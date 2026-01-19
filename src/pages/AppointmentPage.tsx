import { useState } from 'react';
import { Calendar, MapPin, Clock, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import Button from '../components/ui/Button';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import Alert from '../components/ui/Alert';
import { Term } from '../components/TermExplainer';
import ApplicationJourney from '../components/ApplicationJourney';

interface TimeSlot {
  time: string;
  available: boolean;
  reason?: string;
}

interface Location {
  id: string;
  name: string;
  address: string;
  distance: string;
}

export default function AppointmentPage() {
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<string>('');

  // Mock data
  const locations: Location[] = [
    { id: '1', name: 'PSK Mumbai Central', address: 'Central Plaza, Mumbai - 400008', distance: '2.5 km' },
    { id: '2', name: 'PSK Andheri West', address: 'Link Road, Andheri West - 400053', distance: '8.3 km' },
    { id: '3', name: 'POPSK Bandra East', address: 'Post Office Complex, Bandra - 400051', distance: '5.1 km' }
  ];

  const timeSlots: TimeSlot[] = [
    { time: '09:00 AM', available: true },
    { time: '10:00 AM', available: true },
    { time: '11:00 AM', available: false, reason: 'All slots booked for this time. Try selecting a different date or check back tomorrow at 6 AM when new slots are released.' },
    { time: '12:00 PM', available: false, reason: 'Lunch break (12-2 PM). No appointments during this time. Please select a morning or afternoon slot.' },
    { time: '02:00 PM', available: true },
    { time: '03:00 PM', available: true },
    { time: '04:00 PM', available: false, reason: 'Technical maintenance scheduled. This slot will be available again from next week.' }
  ];

  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // Skip Sundays
      if (date.getDay() !== 0) {
        dates.push({
          date: date.toISOString().split('T')[0],
          display: date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }),
          available: i <= 7 ? Math.random() > 0.3 : true
        });
      }
    }
    
    return dates;
  };

  const availableDates = getAvailableDates();
  const availableSlots = timeSlots.filter(slot => slot.available).length;

  return (
    <div className="min-h-screen bg-gray-50 py-4 md:py-8">
      <div className="container mx-auto px-2 sm:px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-4 lg:gap-6">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Book Your Appointment</h1>
              <p className="text-sm md:text-base text-gray-600 mb-6 md:mb-8">
                Select a convenient date, time, and location at your nearest <Term term="PSK">PSK</Term> or <Term term="POPSK">POPSK</Term>
              </p>

              {/* Step Indicator */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8">
                <div className={`p-3 md:p-4 rounded-lg border-2 ${selectedLocation ? 'border-green-500 bg-green-50' : 'border-blue-500 bg-blue-50'}`}>
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center ${selectedLocation ? 'bg-green-500' : 'bg-blue-500'} text-white font-semibold text-sm md:text-base`}>
                      {selectedLocation ? <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5" /> : '1'}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm md:text-base">Select Location</p>
                      <p className="text-[10px] md:text-xs text-gray-600">Choose nearest <Term term="PSK">PSK</Term></p>
                    </div>
                  </div>
                </div>

                <div className={`p-3 md:p-4 rounded-lg border-2 ${selectedDate ? 'border-green-500 bg-green-50' : selectedLocation ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-gray-50'}`}>
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center ${selectedDate ? 'bg-green-500' : selectedLocation ? 'bg-blue-500' : 'bg-gray-300'} text-white font-semibold text-sm md:text-base`}>
                      {selectedDate ? <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5" /> : '2'}
                    </div>
                    <div className="flex-1">
                      <p className={`font-semibold text-sm md:text-base ${selectedLocation ? 'text-gray-900' : 'text-gray-400'}`}>Select Date</p>
                      <p className={`text-[10px] md:text-xs ${selectedLocation ? 'text-gray-600' : 'text-gray-400'}`}>Pick available day</p>
                    </div>
                  </div>
                </div>

                <div className={`p-3 md:p-4 rounded-lg border-2 ${selectedSlot ? 'border-green-500 bg-green-50' : selectedDate ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-gray-50'}`}>
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center ${selectedSlot ? 'bg-green-500' : selectedDate ? 'bg-blue-500' : 'bg-gray-300'} text-white font-semibold text-sm md:text-base`}>
                      {selectedSlot ? <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5" /> : '3'}
                    </div>
                    <div className="flex-1">
                      <p className={`font-semibold text-sm md:text-base ${selectedDate ? 'text-gray-900' : 'text-gray-400'}`}>Select Time</p>
                      <p className={`text-[10px] md:text-xs ${selectedDate ? 'text-gray-600' : 'text-gray-400'}`}>Choose time slot</p>
                    </div>
                  </div>
                </div>
              </div>

          {/* Location Selection */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Step 1: Choose Location
              </CardTitle>
              <CardDescription>Select the Passport Seva Kendra nearest to you</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {locations.map(location => (
                  <div
                    key={location.id}
                    onClick={() => setSelectedLocation(location.id)}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedLocation === location.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{location.name}</h3>
                        <p className="text-sm text-gray-600 mt-1">{location.address}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-sm text-gray-500 flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {location.distance} away
                          </span>
                          <span className="text-sm text-green-600 flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            Appointments available
                          </span>
                        </div>
                      </div>
                      {selectedLocation === location.id && (
                        <CheckCircle2 className="h-6 w-6 text-blue-600 shrink-0" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <Alert type="info" className="mt-4">
                <strong>Pro tip:</strong> Choose a location close to your residence address to avoid issues during verification.
              </Alert>
            </CardContent>
          </Card>

          {/* Date Selection - Level 2 Fix: Clear availability feedback */}
          {selectedLocation && (
            <Card className="mb-6 animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Step 2: Choose Date
                </CardTitle>
                <CardDescription>
                  Select an available date within the next 30 days. 
                  <span className="text-green-600 ml-1">Green = Available</span>, 
                  <span className="text-red-600 ml-1">Red = Full</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2">
                  {availableDates.map(({ date, display, available }) => (
                    <div key={date} className="relative group">
                      <button
                        onClick={() => available && setSelectedDate(date)}
                        disabled={!available}
                        className={`w-full p-3 text-center rounded-lg border-2 transition-all ${
                          selectedDate === date
                            ? 'border-blue-500 bg-blue-500 text-white font-semibold'
                            : available
                            ? 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                            : 'border-red-200 bg-red-50 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        <div className="text-xs">{display.split(',')[0]}</div>
                        <div className="text-sm font-semibold mt-1">{display.split(' ')[1]}</div>
                        {!available && (
                          <div className="text-xs text-red-600 mt-1">Full</div>
                        )}
                      </button>
                      
                      {/* Level 2 Fix: Show reason why date is unavailable */}
                      {!available && (
                        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-48 p-2 bg-amber-50 border border-amber-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 text-left">
                          <p className="text-xs text-amber-900">
                            <strong>All slots booked.</strong> Try:
                          </p>
                          <ul className="text-xs text-amber-700 mt-1 list-disc list-inside">
                            <li>Select another date</li>
                            <li>Check back at 6 AM daily</li>
                            <li>Try a different location</li>
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {!selectedDate && (
                  <Alert type="warning" className="mt-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <strong>Limited availability!</strong> Book early to get your preferred date.
                        <p className="text-sm mt-1">New slots are released every Monday at 6:00 AM.</p>
                      </div>
                    </div>
                  </Alert>
                )}
              </CardContent>
            </Card>
          )}

          {/* Time Slot Selection - Level 2 Fix: Explain unavailable slots */}
          {selectedDate && (
            <Card className="mb-6 animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Step 3: Choose Time Slot
                </CardTitle>
                <CardDescription>
                  {availableSlots} of {timeSlots.length} slots available for {new Date(selectedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">
                  {timeSlots.map(slot => (
                    <div key={slot.time} className="relative group">
                      <button
                        onClick={() => slot.available && setSelectedSlot(slot.time)}
                        disabled={!slot.available}
                        className={`w-full p-4 text-center rounded-lg border-2 transition-all ${
                          selectedSlot === slot.time
                            ? 'border-blue-500 bg-blue-500 text-white font-semibold'
                            : slot.available
                            ? 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                            : 'border-red-200 bg-red-50 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        <div className="text-lg font-semibold">{slot.time}</div>
                        {!slot.available && (
                          <div className="text-xs mt-1 flex items-center justify-center gap-1 text-red-600">
                            <AlertCircle className="h-3 w-3" />
                            Unavailable
                          </div>
                        )}
                      </button>

                      {/* Level 2 Fix: Show detailed reason for unavailability on hover */}
                      {!slot.available && slot.reason && (
                        <div className="absolute left-0 right-0 top-full mt-2 p-3 bg-amber-50 border border-amber-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                          <div className="flex items-start gap-2">
                            <Info className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                            <div>
                              <p className="text-sm text-amber-900 font-medium">Why is this unavailable?</p>
                              <p className="text-xs text-amber-700 mt-1">{slot.reason}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Level 2 Fix: Summary of unavailable slots with guidance */}
                {timeSlots.some(s => !s.available) && (
                  <Alert type="warning" className="mt-4">
                    <div>
                      <strong>Some slots are unavailable.</strong> Hover over unavailable slots to see why.
                      <ul className="text-sm mt-2 space-y-1 list-disc list-inside">
                        <li><strong>Booked slots:</strong> Try a different date or check back at 6 AM daily</li>
                        <li><strong>Lunch break (12-2 PM):</strong> No appointments during this time</li>
                        <li><strong>Maintenance:</strong> Will be available again soon</li>
                      </ul>
                    </div>
                  </Alert>
                )}
              </CardContent>
            </Card>
          )}

          {/* Confirmation Summary */}
          {selectedSlot && (
            <Card className="mb-6 animate-fade-in border-2 border-green-500">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Appointment Summary</h3>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">{locations.find(l => l.id === selectedLocation)?.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">
                          {new Date(selectedDate).toLocaleDateString('en-IN', { 
                            weekday: 'long', 
                            day: 'numeric', 
                            month: 'long', 
                            year: 'numeric' 
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">{selectedSlot}</span>
                      </div>
                    </div>

                    <div className="mt-6 flex gap-3">
                      <Button size="lg" className="flex-1">
                        Confirm Appointment
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => {
                          setSelectedLocation('');
                          setSelectedDate('');
                          setSelectedSlot('');
                        }}
                      >
                        Start Over
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Important Instructions */}
          <Card>
            <CardContent className="p-6 bg-yellow-50">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                What to Bring to <Term term="PSK">PSK</Term>
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="font-semibold min-w-5">1.</span>
                  <span>All original documents + one self-attested photocopy each</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold min-w-5">2.</span>
                  <span>Arrive 15 minutes before for <Term term="Biometric">biometric</Term> capture</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold min-w-5">3.</span>
                  <span>Printout of appointment confirmation with <Term term="ARN">ARN</Term></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold min-w-5">4.</span>
                  <span>Mobile phones and electronic devices are not allowed inside</span>
                </li>
              </ul>
            </CardContent>
          </Card>
            </div>

            {/* Sidebar - Application Journey */}
            <div className="lg:col-span-1">
              <div className="sticky top-4">
                <ApplicationJourney variant="sidebar" currentStep={4} />
                
                <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                  <h4 className="font-semibold text-[#0c1364] mb-2">💡 Did you know?</h4>
                  <p className="text-sm text-gray-700">
                    <Term term="POPSK">POPSK</Term> locations at post offices often have shorter wait times than regular <Term term="PSK">PSK</Term> centers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
