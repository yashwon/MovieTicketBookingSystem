import { useState as useReactState, useCallback as useReactCallback, useMemo as useReactMemo, useRef as useReactRef } from "react";
import { Link, useParams, Redirect } from "wouter";
import { 
  useGetSeats, 
  useBookSeats, 
  getGetSeatsQueryKey, 
  getGetSeatStatsQueryKey, 
  getGetBookingsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Armchair, AlertCircle, Star, Clock, ArrowLeft } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { getMovieById } from "@/lib/movies";

export default function Booking() {
  const params = useParams<{ movieId: string }>();
  const movie = getMovieById(params.movieId ?? "");

  const { data: seats, isLoading, error } = useGetSeats();
  const bookSeats = useBookSeats();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [selectedSeats, setSelectedSeats] = useReactState<number[]>([]);

  const handleSeatClick = useReactCallback((seatNumber: number, status: string) => {
    if (status === "booked") return;
    setSelectedSeats((prev) =>
      prev.includes(seatNumber) ? prev.filter((s) => s !== seatNumber) : [...prev, seatNumber]
    );
  }, []);

  const mutateFnRef = useReactRef(bookSeats.mutate);
  mutateFnRef.current = bookSeats.mutate;

  const handleBook = useReactCallback(() => {
    if (selectedSeats.length === 0) return;
    mutateFnRef.current(
      { data: { seat_numbers: selectedSeats } },
      {
        onSuccess: () => {
          toast({ title: "Booking Confirmed!", description: `Successfully booked ${selectedSeats.length} seat(s). Enjoy the movie!` });
          setSelectedSeats([]);
          queryClient.invalidateQueries({ queryKey: getGetSeatsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetSeatStatsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetBookingsQueryKey() });
        },
        onError: (err: { error?: string }) => {
          toast({ variant: "destructive", title: "Booking Failed", description: err.error || "Failed to book seats. Please try again." });
        },
      }
    );
  }, [selectedSeats, queryClient, toast]);

  const allBooked = useReactMemo(() => seats?.every((s) => s.status === "booked") ?? false, [seats]);

  const sortedSeats = useReactMemo(() => {
    if (!seats) return [];
    return [...seats].sort((a, b) => a.seat_number - b.seat_number);
  }, [seats]);

  if (!movie) return <Redirect to="/" />;

  return (
    <div className="min-h-[100dvh] bg-[#0F172A]">
      {/* Movie backdrop header */}
      <div className="relative h-56 md:h-72 overflow-hidden">
        <img src={movie.backdrop} alt={movie.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/70 to-[#0F172A]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/80 to-transparent" />
        <div className="absolute inset-0 flex items-end px-4 md:px-8 pb-8 pt-20 max-w-6xl mx-auto">
          <div className="flex items-end gap-5">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-20 md:w-28 rounded-xl shadow-2xl border border-white/10 shrink-0"
            />
            <div>
              <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors mb-3">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to movies
              </Link>
              <h1 className="text-2xl md:text-4xl font-black text-white tracking-tight leading-tight">{movie.title}</h1>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-slate-400">
                <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-current" /> {movie.rating}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {movie.duration}
                </span>
                <span>{movie.year}</span>
                <span className="hidden sm:inline">{movie.genre.join(" · ")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 md:px-8 py-10 max-w-5xl">
        {error ? (
          <Alert variant="destructive" className="max-w-md mx-auto glass-panel border-red-500/30">
            <AlertCircle className="h-4 w-4 text-red-500" />
            <AlertDescription className="text-slate-200">
              Failed to load seating chart. Please try refreshing.
            </AlertDescription>
          </Alert>
        ) : (
          <div className="flex flex-col lg:flex-row gap-10 items-start">

            {/* Seat grid */}
            <div className="flex-1 w-full">
              <div className="mb-6 text-center">
                <h2 className="text-xl font-bold text-white mb-1">Select Your Seats</h2>
                <p className="text-slate-500 text-sm">Screen is at the front</p>
              </div>

              <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/5">
                <div className="cinema-screen w-full h-7 mb-10 flex items-center justify-center">
                  <span className="text-[11px] uppercase tracking-widest text-slate-500 font-semibold">Screen</span>
                </div>

                {isLoading ? (
                  <div className="seat-grid w-full">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <div key={i} className="aspect-square bg-slate-700/40 rounded-xl animate-pulse" />
                    ))}
                  </div>
                ) : (
                  <motion.div
                    variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.04 } } }}
                    initial="hidden"
                    animate="show"
                    className="seat-grid w-full"
                  >
                    {sortedSeats.map((seat) => {
                      const isSelected = selectedSeats.includes(seat.seat_number);
                      const isBooked = seat.status === "booked";
                      return (
                        <motion.button
                          key={seat.id}
                          variants={{ hidden: { opacity: 0, scale: 0.75, y: 10 }, show: { opacity: 1, scale: 1, y: 0 } }}
                          whileHover={!isBooked ? { scale: 1.12 } : {}}
                          whileTap={!isBooked ? { scale: 0.93 } : {}}
                          onClick={() => handleSeatClick(seat.seat_number, seat.status)}
                          disabled={isBooked}
                          className={[
                            "aspect-square relative rounded-t-xl rounded-b-md flex flex-col items-center justify-center transition-colors duration-200",
                            isBooked
                              ? "bg-rose-500/20 text-rose-500 border border-rose-500/30 cursor-not-allowed"
                              : isSelected
                              ? "bg-indigo-600 text-white shadow-[0_0_18px_rgba(79,70,229,0.55)] border border-indigo-400"
                              : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 hover:bg-emerald-500/30 cursor-pointer",
                          ].join(" ")}
                        >
                          <span className="text-xs font-bold">{seat.seat_number}</span>
                          <div className={`absolute bottom-0 w-3/4 h-1.5 rounded-full mb-1 opacity-40 ${isBooked ? "bg-rose-500" : isSelected ? "bg-white" : "bg-emerald-500"}`} />
                        </motion.button>
                      );
                    })}
                  </motion.div>
                )}

                <div className="mt-10 flex items-center justify-center gap-6 text-xs text-slate-400">
                  <LegendItem color="bg-emerald-500/20 border-emerald-500/30" label="Available" />
                  <LegendItem color="bg-indigo-600 border-indigo-400" label="Selected" />
                  <LegendItem color="bg-rose-500/20 border-rose-500/30" label="Booked" />
                </div>
              </div>
            </div>

            {/* Booking summary sidebar */}
            <div className="w-full lg:w-80 lg:sticky lg:top-24">
              <div className="glass-panel p-6 rounded-3xl border border-white/5">
                <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
                  <Armchair className="w-5 h-5 text-indigo-400" />
                  Booking Summary
                </h3>

                <div className="space-y-3 text-sm mb-6">
                  <SummaryRow label="Movie" value={movie.title} />
                  <SummaryRow label="Duration" value={movie.duration} />
                  <SummaryRow label="Show Time" value="Today, 8:00 PM" />
                  <div className="border-t border-white/10 pt-4 mt-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <span className="text-slate-400">Selected Seats</span>
                      <span className="text-white font-medium text-right max-w-[150px]">
                        {selectedSeats.length > 0
                          ? selectedSeats.sort((a, b) => a - b).join(", ")
                          : <span className="text-slate-500">None</span>}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Seats</span>
                      <span className="text-white font-medium">{selectedSeats.length}</span>
                    </div>
                    <div className="flex justify-between items-center text-base font-bold pt-2 border-t border-white/10">
                      <span className="text-white">Total</span>
                      <span className="text-indigo-400">${(selectedSeats.length * 15).toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {allBooked && (
                  <p className="text-center text-sm text-rose-400 mb-4">All seats are booked for this show.</p>
                )}

                <Button
                  className="w-full h-12 text-base font-semibold rounded-xl bg-white text-black hover:bg-slate-200 transition-all disabled:opacity-40 disabled:bg-slate-700 disabled:text-slate-400"
                  disabled={selectedSeats.length === 0 || bookSeats.isPending || allBooked}
                  onClick={handleBook}
                >
                  {bookSeats.isPending && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                  {bookSeats.isPending ? "Booking..." : "Book Tickets"}
                </Button>

                <Link href="/my-bookings" className="mt-3 flex items-center justify-center text-xs text-slate-500 hover:text-slate-300 transition-colors">
                  View my bookings
                </Link>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-4 h-4 rounded-t-md border ${color}`} />
      <span>{label}</span>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-slate-400">{label}</span>
      <span className="text-white font-medium">{value}</span>
    </div>
  );
}
