'use client';

import { SafeListing, SafeReservation, SafeUser } from '@/app/types';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { catagories } from '@/app/component/navbar/Catagories'; 
import Container from '@/app/component/navbar/Container';
import ListingInfo from '@/app/component/listings/ListingInfo';
import ListingReservation from '@/app/component/listings/ListingReservation';
import useLoginModal from '@/app/hooks/useLoginModal';
import { useRouter } from 'next/navigation';
import { differenceInDays, eachDayOfInterval, addDays } from 'date-fns';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { DateRange } from 'react-day-picker';
import ListingHead from '@/app/component/listings/ListingHead';

const initialDateRange: DateRange | undefined = undefined;

interface ListingClientProps {
  reservations?: SafeReservation[];
  currentUser?: SafeUser | null;
  listing: SafeListing & { user: SafeUser };
}

const ListingClient: React.FC<ListingClientProps> = ({
  currentUser,
  listing,
  reservations = [],
}) => {
  const router = useRouter();
  const loginModal = useLoginModal();
  const [isLoading, setIsLoading] = useState(false);
  const [totalPrice, setTotalPrice] = useState(listing.price);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(initialDateRange);

  const handleDateChange = useCallback((value: DateRange | undefined) => {
    setDateRange(value);
  }, []);

  const category = useMemo(() => {
    return catagories.find((item) => item.label === listing.category) || null;
  }, [listing.category]);

  const disabledDates = useMemo(() => {
    const dates: Date[] = [];
    reservations.forEach((reservation) => {
      const range = eachDayOfInterval({
        start: new Date(reservation.startDate),
        end: new Date(reservation.endDate),
      });
      dates.push(...range);
    });
    return dates;
  }, [reservations]);

  // Update price when dates change
  useEffect(() => {
    if (dateRange?.from && dateRange?.to) {
      const dayCount = differenceInDays(dateRange.to, dateRange.from);
      if (dayCount > 0) {
        setTotalPrice(dayCount * listing.price);
      } else {
        setTotalPrice(listing.price);
      }
    } else {
      setTotalPrice(listing.price);
    }
  }, [dateRange, listing.price]);

  const onCreateReservation = useCallback(() => {
    if (!currentUser) return loginModal.onOpen();

    // Validate dates
    if (!dateRange?.from || !dateRange?.to) {
      toast.error('Please select check-in and check-out dates');
      return;
    }

    if (dateRange.to <= dateRange.from) {
      toast.error('Check-out date must be after check-in date');
      return;
    }

    const dayCount = differenceInDays(dateRange.to, dateRange.from);
    if (dayCount < 1) {
      toast.error('Minimum booking is 1 night');
      return;
    }

    setIsLoading(true);
    axios.post('/api/reservations', {
      totalPrice,
      startDate: dateRange.from.toISOString(),
      endDate: dateRange.to.toISOString(),
      listingId: listing?.id,
    })
    .then(() => {
      toast.success('Listing reserved!');
      setDateRange(initialDateRange);
      router.push('/trips');
      router.refresh();
    })
    .catch((error) => {
      const message = error?.response?.data?.error || 'Something went wrong.';
      toast.error(message);
    })
    .finally(() => setIsLoading(false));
  }, [currentUser, loginModal, listing?.id, dateRange, totalPrice, router]);

  return (
    <Container>
      <div className="max-w-screen-lg mx-auto">
        <div className="flex flex-col gap-8">
          <ListingHead
            title={listing.title}
            imageSrc={listing.imageSrc}
            locationValue={listing.locationValue}
            id={listing.id}
            currentUser={currentUser}
          />
          <div className="grid grid-cols-1 md:grid-cols-7 md:gap-10 mt-6">
            <ListingInfo
              user={listing.user}
              category={category}
              description={listing.description}
              roomCount={listing.roomCount}
              guestCount={listing.guestCount}
              bathroomCount={listing.bathroomCount}
              locationValue={listing.locationValue}
            />
            <div className="order-first mb-10 md:order-last md:col-span-3">
              <ListingReservation
                price={listing.price}
                dateRange={dateRange}
                onChange={handleDateChange}
                disabledDates={disabledDates}
                onSubmit={onCreateReservation}
                disabled={isLoading}
              />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ListingClient;