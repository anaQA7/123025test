import { useState } from "react";
import { MapPin, Calendar, Users, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { DateRange } from "react-day-picker";

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
}

export interface SearchFilters {
  location: string;
  dateRange: DateRange | undefined;
  guests: number;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [location, setLocation] = useState("");
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [guests, setGuests] = useState(1);
  const [showLocationInput, setShowLocationInput] = useState(false);
  const [showGuestsPopover, setShowGuestsPopover] = useState(false);

  const handleSearch = () => {
    onSearch({ location, dateRange, guests });
  };

  return (
    <div className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-primary hidden md:block" style={{ fontFamily: 'Fraunces, serif' }}>
            airbnb
          </h1>
          
          <div className="flex-1 max-w-4xl">
            <div className="flex items-center bg-white rounded-full shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_2px_16px_rgba(0,0,0,0.12)] transition-shadow duration-300">
              {/* Location */}
              <Popover open={showLocationInput} onOpenChange={setShowLocationInput}>
                <PopoverTrigger asChild>
                  <button className="flex items-center gap-2 px-6 py-3 hover:bg-muted/50 rounded-l-full transition-colors flex-1 text-left group">
                    <MapPin className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold">Where</span>
                      <span className="text-sm text-muted-foreground truncate">
                        {location || "Search destinations"}
                      </span>
                    </div>
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-80 p-4" align="start">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Where to?</label>
                    <input
                      type="text"
                      placeholder="Search destinations"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      autoFocus
                    />
                  </div>
                </PopoverContent>
              </Popover>

              <div className="w-px h-8 bg-border" />

              {/* Dates */}
              <Popover>
                <PopoverTrigger asChild>
                  <button className="flex items-center gap-2 px-6 py-3 hover:bg-muted/50 transition-colors flex-1 text-left group">
                    <Calendar className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold">When</span>
                      <span className="text-sm text-muted-foreground truncate">
                        {dateRange?.from ? (
                          dateRange.to ? (
                            <>
                              {format(dateRange.from, "MMM d")} - {format(dateRange.to, "MMM d")}
                            </>
                          ) : (
                            format(dateRange.from, "MMM d")
                          )
                        ) : (
                          "Add dates"
                        )}
                      </span>
                    </div>
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="center">
                  <CalendarComponent
                    initialFocus
                    mode="range"
                    defaultMonth={dateRange?.from}
                    selected={dateRange}
                    onSelect={setDateRange}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>

              <div className="w-px h-8 bg-border" />

              {/* Guests */}
              <Popover open={showGuestsPopover} onOpenChange={setShowGuestsPopover}>
                <PopoverTrigger asChild>
                  <button className="flex items-center gap-2 px-6 py-3 hover:bg-muted/50 transition-colors flex-1 text-left group">
                    <Users className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold">Who</span>
                      <span className="text-sm text-muted-foreground">
                        {guests} {guests === 1 ? "guest" : "guests"}
                      </span>
                    </div>
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-80 p-4" align="end">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">Guests</div>
                        <div className="text-sm text-muted-foreground">Adults and children</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 rounded-full"
                          onClick={() => setGuests(Math.max(1, guests - 1))}
                          disabled={guests <= 1}
                        >
                          -
                        </Button>
                        <span className="w-8 text-center font-semibold">{guests}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 rounded-full"
                          onClick={() => setGuests(guests + 1)}
                        >
                          +
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              {/* Search Button */}
              <Button
                onClick={handleSearch}
                size="icon"
                className="m-2 rounded-full h-12 w-12 bg-primary hover:bg-primary/90 shadow-md"
              >
                <Search className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
