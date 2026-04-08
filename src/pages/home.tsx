import { useState } from "react";
import { Link } from "wouter";
import { useGetSeatStats } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Ticket, Star, Clock, ChevronDown } from "lucide-react";
import { MOVIES, type Movie } from "@/lib/movies";

export default function Home() {
  const { data: stats } = useGetSeatStats();
  const [featured] = useState<Movie>(MOVIES[0]);

  const scrollToMovies = () => {
    document.getElementById("movies-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-[100dvh] bg-[#0F172A]">

      {/* ── HERO ── */}
      <div className="relative h-[100dvh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={featured.backdrop}
            alt={featured.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/60 to-[#0F172A]/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/40 to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-8 pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="flex flex-wrap items-center gap-2 mb-5">
              {featured.genre.map((g) => (
                <span key={g} className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/10 text-slate-300 border border-white/10">
                  {g}
                </span>
              ))}
              <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-yellow-500/20 text-yellow-400 border border-yellow-500/20">
                <Star className="w-3 h-3 fill-current" /> {featured.rating}
              </span>
              <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/10 text-slate-300 border border-white/10">
                <Clock className="w-3 h-3" /> {featured.duration}
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[1.05] mb-4">
              Book Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
                Movie Experience
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-xl leading-relaxed font-light">
              {featured.description}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href={`/booking/${featured.id}`}>
                <Button size="lg" className="h-13 px-8 text-base font-semibold rounded-full bg-white text-black hover:bg-slate-200 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.25)]">
                  <Ticket className="mr-2 h-5 w-5" />
                  Book Tickets
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                onClick={scrollToMovies}
                className="h-13 px-8 text-base font-semibold rounded-full border-white/20 text-white hover:bg-white/10 transition-all duration-300"
              >
                Explore Movies
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {stats && (
              <div className="flex items-center gap-6 mt-10 text-sm text-slate-400">
                <span><strong className="text-white">{stats.available}</strong> seats available</span>
                <span className="w-1 h-1 rounded-full bg-slate-600" />
                <span><strong className="text-white">{stats.booked}</strong> already booked</span>
                <span className="w-1 h-1 rounded-full bg-slate-600" />
                <span><strong className="text-white">{stats.total}</strong> total capacity</span>
              </div>
            )}
          </motion.div>
        </div>

        <button
          onClick={scrollToMovies}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </button>
      </div>

      {/* ── MOVIES GRID ── */}
      <div id="movies-section" className="container mx-auto px-4 md:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-2">Now Showing</h2>
          <p className="text-slate-400">Choose your movie and pick your seats.</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {MOVIES.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MovieCard({ movie, index }: { movie: Movie; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/booking/${movie.id}`}>
        <div className="group relative rounded-2xl overflow-hidden cursor-pointer bg-[#1E293B] border border-white/5 hover:border-white/20 transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
          {/* Poster */}
          <div className="relative aspect-[2/3] overflow-hidden">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <Link href={`/booking/${movie.id}`}>
                <Button
                  size="sm"
                  className="w-full rounded-full bg-white text-black font-semibold hover:bg-slate-200 text-xs"
                >
                  <Ticket className="w-3.5 h-3.5 mr-1.5" />
                  Book Now
                </Button>
              </Link>
            </div>
            {/* Rating badge */}
            <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-yellow-400 text-xs font-bold">
              <Star className="w-3 h-3 fill-current" />
              {movie.rating}
            </div>
          </div>

          {/* Info */}
          <div className="p-3">
            <h3 className="text-sm font-bold text-white truncate mb-1">{movie.title}</h3>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>{movie.year}</span>
              <span>·</span>
              <span>{movie.duration}</span>
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {movie.genre.slice(0, 2).map((g) => (
                <span key={g} className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-white/5 text-slate-400">
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
