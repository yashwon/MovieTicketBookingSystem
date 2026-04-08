import { 
  useGetBookings, 
  useCancelSeats,
  getGetBookingsQueryKey,
  getGetSeatsQueryKey,
  getGetSeatStatsQueryKey
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useState as useReactState, useCallback as useReactCallback, useRef as useReactRef } from "react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Ticket, XCircle, AlertCircle, Film, Ban, CheckCircle2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Link } from "wouter";

export default function MyBookings() {
  const { data: bookings, isLoading, error } = useGetBookings();
  const cancelSeats = useCancelSeats();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [cancelingId, setCancelingId] = useReactState<number | null>(null);

  const mutateFnRef = useReactRef(cancelSeats.mutate);
  mutateFnRef.current = cancelSeats.mutate;

  const handleCancel = useReactCallback((bookingId: number, seatNumbers: number[]) => {
    setCancelingId(bookingId);
    mutateFnRef.current({ data: { seat_numbers: seatNumbers } }, {
      onSuccess: () => {
        toast({
          title: "Booking Cancelled",
          description: "Your seats have been successfully cancelled.",
        });
        queryClient.invalidateQueries({ queryKey: getGetBookingsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetSeatsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetSeatStatsQueryKey() });
      },
      onError: (err: { error?: string }) => {
        toast({
          variant: "destructive",
          title: "Cancellation Failed",
          description: err.error || "Failed to cancel booking. Please try again.",
        });
      },
      onSettled: () => {
        setCancelingId(null);
      }
    });
  }, [queryClient, toast]);

  const activeBookings = bookings?.filter((b) => b.status === "active") ?? [];
  const cancelledBookings = bookings?.filter((b) => b.status === "cancelled") ?? [];

  if (error) {
    return (
      <div className="min-h-[100dvh] pt-24 px-4 flex justify-center">
        <Alert variant="destructive" className="max-w-md mt-10 glass-panel border-red-500/30">
          <AlertCircle className="h-4 w-4 text-red-500" />
          <AlertDescription className="text-slate-200">
            Failed to load your bookings. Please try refreshing the page.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] pt-24 pb-12 px-4 max-w-5xl mx-auto">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-white tracking-tight mb-2">My Tickets</h1>
        <p className="text-slate-400 text-lg">Manage your upcoming movie experiences.</p>
      </div>

      {isLoading ? (
        <div className="grid gap-6">
          {[1, 2].map((i) => (
            <div key={i} className="glass-panel p-6 rounded-2xl h-40 animate-pulse border border-white/5" />
          ))}
        </div>
      ) : (
        <div className="space-y-12">

          {/* Active Bookings */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <h2 className="text-xl font-bold text-white">Active Tickets</h2>
              {activeBookings.length > 0 && (
                <span className="ml-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {activeBookings.length}
                </span>
              )}
            </div>

            {activeBookings.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel p-10 text-center rounded-3xl border border-white/5 flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                  <Ticket className="w-8 h-8 text-slate-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">No active bookings</h3>
                <p className="text-slate-400 max-w-sm mx-auto mb-6 text-sm">
                  You don't have any active tickets right now. Grab some seats to experience the magic of cinema.
                </p>
                <Link href="/booking">
                  <Button size="lg" className="rounded-full bg-indigo-600 hover:bg-indigo-700 text-white">
                    Book Tickets
                  </Button>
                </Link>
              </motion.div>
            ) : (
              <motion.div
                variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }}
                initial="hidden"
                animate="show"
                className="grid gap-5"
              >
                <AnimatePresence>
                  {activeBookings.map((booking) => (
                    <motion.div
                      key={booking.id}
                      variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                      layout
                      className="glass-panel p-6 md:p-8 rounded-3xl border border-white/5 flex flex-col md:flex-row gap-6 items-start md:items-center relative overflow-hidden"
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-indigo-500 rounded-l-3xl" />

                      <div className="w-14 h-18 rounded-xl bg-indigo-900/40 border border-indigo-500/30 flex items-center justify-center shrink-0 p-3">
                        <Film className="w-7 h-7 text-indigo-400" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold text-white mb-1">The Void Walker</h3>
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-400 mb-3">
                          <span className="flex items-center gap-1.5">
                            <Ticket className="w-3.5 h-3.5 text-slate-500" />
                            {booking.seat_numbers.length} {booking.seat_numbers.length === 1 ? "Seat" : "Seats"}
                          </span>
                          <span>{format(new Date(booking.created_at), "MMM d, yyyy 'at' h:mm a")}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {booking.seat_numbers.sort((a, b) => a - b).map((seatNum) => (
                            <span
                              key={seatNum}
                              className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                            >
                              Seat {seatNum}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="w-full md:w-auto shrink-0 md:pl-6 md:border-l border-white/10">
                        <Button
                          variant="outline"
                          className="w-full md:w-auto border-rose-500/30 text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors"
                          onClick={() => handleCancel(booking.id, booking.seat_numbers)}
                          disabled={cancelingId === booking.id}
                        >
                          {cancelingId === booking.id ? (
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          ) : (
                            <XCircle className="w-4 h-4 mr-2" />
                          )}
                          Cancel Tickets
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </section>

          {/* Cancelled Tickets */}
          {(cancelledBookings.length > 0 || !isLoading) && (
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Ban className="w-5 h-5 text-rose-400" />
                <h2 className="text-xl font-bold text-white">Cancelled Tickets</h2>
                {cancelledBookings.length > 0 && (
                  <span className="ml-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-400 border border-rose-500/30">
                    {cancelledBookings.length}
                  </span>
                )}
              </div>

              {cancelledBookings.length === 0 ? (
                <div className="glass-panel p-8 text-center rounded-2xl border border-white/5">
                  <p className="text-slate-500 text-sm">No cancelled tickets yet.</p>
                </div>
              ) : (
                <motion.div
                  variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } }}
                  initial="hidden"
                  animate="show"
                  className="grid gap-4"
                >
                  {cancelledBookings.map((booking) => (
                    <motion.div
                      key={booking.id}
                      variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                      className="glass-panel p-5 md:p-6 rounded-2xl border border-white/5 flex flex-col md:flex-row gap-4 items-start md:items-center relative overflow-hidden opacity-70"
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-rose-500/60 rounded-l-2xl" />

                      <div className="w-12 h-12 rounded-xl bg-slate-800 border border-white/5 flex items-center justify-center shrink-0">
                        <Film className="w-5 h-5 text-slate-500" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-base font-semibold text-slate-300">The Void Walker</h3>
                          <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/20">
                            Cancelled
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-500 mb-3">
                          <span className="flex items-center gap-1.5">
                            <Ticket className="w-3 h-3" />
                            {booking.seat_numbers.length} {booking.seat_numbers.length === 1 ? "Seat" : "Seats"}
                          </span>
                          <span>Booked {format(new Date(booking.created_at), "MMM d, yyyy")}</span>
                          {booking.cancelled_at && (
                            <span className="text-rose-400/70">
                              Cancelled {format(new Date(booking.cancelled_at), "MMM d, yyyy 'at' h:mm a")}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {booking.seat_numbers.sort((a, b) => a - b).map((seatNum) => (
                            <span
                              key={seatNum}
                              className="px-2 py-0.5 text-xs font-medium rounded-md bg-slate-800 text-slate-500 border border-white/5 line-through"
                            >
                              Seat {seatNum}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </section>
          )}

        </div>
      )}
    </div>
  );
}
