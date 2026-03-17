/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { fetchBookings, houseLinks, Booking } from './data';
import { LogIn, LogOut, CheckCircle2, MessageCircle, BookOpen, Clock, MapPin, User, Phone, Copy, Check, Info, Sparkles, RefreshCw, Loader2, CalendarDays, History, Archive } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Logo = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="200" height="200" rx="40" fill="#3B4A93"/>
    <path d="M60 80 L100 50 L140 80" stroke="#E5C158" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    <text x="100" y="125" fill="white" fontSize="42" fontFamily="serif" textAnchor="middle" letterSpacing="1">φiloxenia</text>
    <text x="100" y="155" fill="#E5C158" fontSize="12" fontFamily="sans-serif" textAnchor="middle" letterSpacing="2">PROPERTY MANAGEMENT</text>
  </svg>
);

export default function App() {
  const [email, setEmail] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [completedCheckins, setCompletedCheckins] = useState<Set<string>>(new Set());
  const [completedCleaning, setCompletedCleaning] = useState<Set<string>>(new Set());
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'today' | 'previous' | 'archive'>('today');
  const [toast, setToast] = useState<string | null>(null);

  const loadBookings = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchBookings();
      setBookings(data);
    } catch (err) {
      setError('Failed to load bookings. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      loadBookings();
    }
  }, [isLoggedIn]);

  const handleCopyPhone = (phone: string, id: string) => {
    navigator.clipboard.writeText(phone);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleCleaning = (id: string) => {
    setCompletedCleaning(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail('');
  };

  const toggleCheckin = (id: string) => {
    setCompletedCheckins(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const formatWhatsAppMessage = (name: string, listing: string) => {
    const houseLink = houseLinks[listing] || 'https://example.com/guide-not-found';
    const message = `Dear ${name},

Thank you for choosing ${listing} for your upcoming stay. We are committed to providing you with a seamless and high-quality hospitality experience.

To ensure your arrival is as efficient and stress-free as possible, we have meticulously prepared a Digital Arrival Guide.

👉 You may access the guide via the following link:
${houseLink}

Could you please reply to this message with your estimated arrival time? 🕒

We look forward to hosting you and wish you a pleasant stay! ✈️

Best regards,`;
    return encodeURIComponent(message);
  };

  const formatPhoneNumber = (phone: string) => {
    return phone.replace(/\D/g, '');
  };

  const handleCompleteTask = (id: string, actionName: string) => {
    setToast(`Success! Task marked as ${actionName}.`);
    setTimeout(() => setToast(null), 3000);
    
    // Add to completed tasks after a short delay for animation
    setTimeout(() => {
      setCompletedTasks(prev => new Set(prev).add(id));
      // Note: Direct write-back to a published Google Sheet CSV is not possible from the frontend.
      // To implement real two-way sync, a Google Apps Script Web App or backend is required.
      console.log(`Task ${id} marked as ${actionName}. Syncing to backend...`);
    }, 600);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
          <Logo className="w-24 h-24 mb-4 shadow-lg rounded-3xl" />
          <h2 className="mt-2 text-center text-3xl font-extrabold text-gray-900">
            Filoxenia
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to view your assigned bookings
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <form className="space-y-6" onSubmit={handleLogin}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email address
                </label>
                <div className="mt-1">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  <LogIn className="w-5 h-5 mr-2" />
                  Log in
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isToday = (dateStr: string) => {
    if (!dateStr) return false;
    const d = new Date(dateStr);
    d.setHours(0, 0, 0, 0);
    return d.getTime() === today.getTime();
  };

  const isBeforeToday = (dateStr: string) => {
    if (!dateStr) return true; // Treat empty dates as previous
    const d = new Date(dateStr);
    d.setHours(0, 0, 0, 0);
    return d.getTime() < today.getTime();
  };

  const assignedBookings = bookings.filter(
    (b) => b.email.toLowerCase() === email.toLowerCase()
  );

  const incompleteBookings = assignedBookings.filter(b => !completedTasks.has(b.id));
  const archivedBookings = assignedBookings.filter(b => completedTasks.has(b.id));

  const todayBookings = incompleteBookings.filter(b => isToday(b.date));
  const previousBookings = incompleteBookings.filter(b => isBeforeToday(b.date));

  let displayedBookings = todayBookings;
  if (activeTab === 'previous') displayedBookings = previousBookings;
  if (activeTab === 'archive') displayedBookings = archivedBookings;

  return (
    <div className="min-h-screen bg-gray-50 pb-12 relative flex flex-col">
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-green-600 text-white px-6 py-3 rounded-full shadow-lg flex items-center space-x-2"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-medium">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="bg-[#3B4A93] shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Logo className="w-10 h-10" />
            <h1 className="text-xl font-bold text-white truncate hidden sm:block">Filoxenia Tasks</h1>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={loadBookings}
              disabled={isLoading}
              className="inline-flex items-center px-3 py-1.5 border border-transparent shadow-sm text-sm font-medium rounded-md text-[#3B4A93] bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 mr-2 hidden sm:inline-block ${isLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline-block">{isLoading ? 'Refreshing...' : 'Refresh'}</span>
              <RefreshCw className={`w-4 h-4 sm:hidden ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center px-3 py-1.5 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-[#2a3568] hover:bg-[#1f274d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
            >
              <LogOut className="w-4 h-4 mr-2 hidden sm:inline-block" />
              <span className="hidden sm:inline-block">Logout</span>
              <LogOut className="w-4 h-4 sm:hidden" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-8 flex-grow flex flex-col">
        {/* Top Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('today')}
              className={`${
                activeTab === 'today'
                  ? 'border-[#3B4A93] text-[#3B4A93]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              <CalendarDays className="w-5 h-5 mr-2" />
              Today's Tasks
              <span className={`ml-3 py-0.5 px-2.5 rounded-full text-xs font-medium md:inline-block ${
                activeTab === 'today' ? 'bg-indigo-100 text-[#3B4A93]' : 'bg-gray-100 text-gray-900'
              }`}>
                {todayBookings.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('previous')}
              className={`${
                activeTab === 'previous'
                  ? 'border-[#3B4A93] text-[#3B4A93]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              <History className="w-5 h-5 mr-2" />
              Previous Tasks
              <span className={`ml-3 py-0.5 px-2.5 rounded-full text-xs font-medium md:inline-block ${
                activeTab === 'previous' ? 'bg-indigo-100 text-[#3B4A93]' : 'bg-gray-100 text-gray-900'
              }`}>
                {previousBookings.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('archive')}
              className={`${
                activeTab === 'archive'
                  ? 'border-[#3B4A93] text-[#3B4A93]'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              <Archive className="w-5 h-5 mr-2" />
              Archive
              <span className={`ml-3 py-0.5 px-2.5 rounded-full text-xs font-medium md:inline-block ${
                activeTab === 'archive' ? 'bg-indigo-100 text-[#3B4A93]' : 'bg-gray-100 text-gray-900'
              }`}>
                {archivedBookings.length}
              </span>
            </button>
          </nav>
        </div>

        {isLoading && bookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-grow py-12">
            <Loader2 className="w-10 h-10 text-[#3B4A93] animate-spin mb-4" />
            <p className="text-gray-500 font-medium">Loading tasks...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6 rounded-r-xl">
            <div className="flex">
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        ) : displayedBookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-grow text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="h-10 w-10 text-green-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">All caught up!</h3>
            <p className="mt-2 text-gray-500 max-w-[250px]">
              There are no {activeTab === 'today' ? 'tasks for today' : activeTab === 'previous' ? 'previous tasks' : 'archived tasks'} assigned to {email}.
            </p>
          </div>
        ) : (
          <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest & Info</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Arrival</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <AnimatePresence>
                    {displayedBookings.map((booking) => {
                      const isCleaningTask = booking.extraInfo.toUpperCase().includes('CHECK CLEANING');
                      const isCompleted = completedCheckins.has(booking.id) || completedTasks.has(booking.id) || completedCleaning.has(booking.id);

                      return (
                        <motion.tr 
                          key={booking.id}
                          layout
                          initial={{ opacity: 0, backgroundColor: '#f9fafb' }}
                          animate={{ opacity: 1, backgroundColor: '#ffffff' }}
                          exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                          className={isCompleted ? 'bg-gray-50 opacity-75' : 'hover:bg-gray-50 transition-colors'}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              {isCleaningTask ? <Sparkles className="w-5 h-5 text-blue-500 mr-3" /> : <MapPin className="w-5 h-5 text-gray-400 mr-3" />}
                              <div>
                                <div className={`text-sm font-medium ${isCleaningTask ? 'text-blue-900' : 'text-gray-900'}`}>
                                  {booking.listing || 'Unknown Listing'}
                                </div>
                                <div className="text-xs text-gray-500 mt-1">
                                  {isCleaningTask ? (
                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">Cleaning</span>
                                  ) : (
                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800">Check-in</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            {!isCleaningTask ? (
                              <div>
                                <div className="text-sm font-medium text-gray-900 flex items-center">
                                  <User className="w-4 h-4 mr-1 text-gray-400" />
                                  {booking.name}
                                </div>
                                <div className="text-sm text-gray-500 mt-0.5 ml-5">{booking.guests} guests</div>
                                {booking.extraInfo && (
                                  <div className="mt-2 text-xs text-amber-700 bg-amber-50 rounded p-1.5 inline-block max-w-[200px] truncate" title={booking.extraInfo}>
                                    <Info className="w-3 h-3 inline mr-1" />
                                    {booking.extraInfo}
                                  </div>
                                )}
                              </div>
                            ) : (
                              <span className="text-sm text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {!isCleaningTask ? (
                              <div className="text-sm text-gray-900 flex items-center">
                                <Clock className="w-4 h-4 mr-1.5 text-gray-400" />
                                {booking.arrival || 'TBD'}
                              </div>
                            ) : (
                              <span className="text-sm text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {!isCleaningTask ? (
                              <div className="flex items-center space-x-2">
                                <span className="text-sm font-mono text-gray-900">{booking.telephone}</span>
                                <button
                                  onClick={() => handleCopyPhone(booking.telephone, booking.id)}
                                  className="text-gray-400 hover:text-gray-600 focus:outline-none bg-gray-100 hover:bg-gray-200 p-1.5 rounded-md transition-colors"
                                  title="Copy phone number"
                                >
                                  {copiedId === booking.id ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                                </button>
                              </div>
                            ) : (
                              <span className="text-sm text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex items-center justify-end space-x-3">
                              {!isCleaningTask && (
                                <>
                                  <a
                                    href={`https://wa.me/${formatPhoneNumber(booking.telephone)}?text=${formatWhatsAppMessage(booking.name, booking.listing)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => handleCompleteTask(booking.id, 'Sent')}
                                    className="p-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-full transition-colors"
                                    title="Send WhatsApp"
                                  >
                                    <MessageCircle className="w-5 h-5" />
                                  </a>
                                  {houseLinks[booking.listing] && (
                                    <a
                                      href={houseLinks[booking.listing]}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="p-2 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-full transition-colors"
                                      title="House Manual"
                                    >
                                      <BookOpen className="w-5 h-5" />
                                    </a>
                                  )}
                                </>
                              )}
                              <button
                                onClick={() => {
                                  if (isCleaningTask) toggleCleaning(booking.id);
                                  else toggleCheckin(booking.id);
                                  handleCompleteTask(booking.id, 'Completed');
                                }}
                                disabled={activeTab === 'archive'}
                                className={`p-2 rounded-full transition-colors ${
                                  activeTab === 'archive' || isCompleted
                                    ? 'text-gray-400 bg-gray-100 cursor-not-allowed'
                                    : 'text-gray-600 bg-gray-100 hover:bg-emerald-100 hover:text-emerald-600'
                                }`}
                                title={activeTab === 'archive' || isCompleted ? 'Completed' : 'Mark as Completed'}
                              >
                                <CheckCircle2 className="w-5 h-5" />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
