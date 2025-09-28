import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Calendar, Clock, Users, MapPin, Trophy, 
  Star, Plus, Filter, Search, CheckCircle 
} from 'lucide-react';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [joinedEvents, setJoinedEvents] = useState(new Set());

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    filterEvents();
  }, [events, searchTerm, filterType]);

  const fetchEvents = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/events`);
      setEvents(response.data.events);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterEvents = () => {
    let filtered = events;

    if (searchTerm) {
      filtered = filtered.filter(event => 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterType !== 'all') {
      filtered = filtered.filter(event => event.type === filterType);
    }

    setFilteredEvents(filtered);
  };

  const joinEvent = async (eventId) => {
    try {
      await axios.post(`${API_BASE_URL}/api/events/${eventId}/join`);
      setJoinedEvents(prev => new Set([...prev, eventId]));
    } catch (error) {
      console.error('Error joining event:', error);
    }
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'Tournament': return 'bg-nexus-accent/20 text-nexus-accent border-nexus-accent/30';
      case 'Training': return 'bg-nexus-secondary/20 text-nexus-secondary border-nexus-secondary/30';
      case 'Meeting': return 'bg-nexus-primary/20 text-nexus-primary border-nexus-primary/30';
      default: return 'bg-gray-600/20 text-gray-400 border-gray-600/30';
    }
  };

  const getEventIcon = (type) => {
    switch (type) {
      case 'Tournament': return <Trophy className="w-5 h-5" />;
      case 'Training': return <Star className="w-5 h-5" />;
      case 'Meeting': return <Users className="w-5 h-5" />;
      default: return <Calendar className="w-5 h-5" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-nexus-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading events...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="section-title">Community Events</h1>
          <p className="text-xl text-gray-300 mb-8">
            Join exciting tournaments, training sessions, and community activities
          </p>
        </div>

        {/* Filters */}
        <div className="card-gaming mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search events..."
                  className="input-gaming w-full pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            {/* Type Filter */}
            <div className="md:w-48">
              <select
                className="input-gaming w-full"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">All Events</option>
                <option value="Tournament">Tournaments</option>
                <option value="Training">Training</option>
                <option value="Meeting">Meetings</option>
                <option value="Fun Event">Fun Events</option>
              </select>
            </div>
          </div>
        </div>

        {/* Featured Upcoming Event */}
        {filteredEvents.length > 0 && (
          <div className="card-gaming mb-8 bg-gradient-to-r from-nexus-primary/10 to-nexus-secondary/10 border-nexus-primary/30">
            <div className="flex items-center mb-4">
              <Star className="w-6 h-6 text-nexus-primary mr-2" />
              <h2 className="text-2xl font-bold">Featured Event</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-3xl font-bold mb-2">{filteredEvents[0].title}</h3>
                <p className="text-gray-300 mb-4">{filteredEvents[0].description}</p>
                <div className="space-y-2">
                  <div className="flex items-center text-nexus-primary">
                    <Calendar className="w-5 h-5 mr-2" />
                    <span>{new Date(filteredEvents[0].date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center text-nexus-secondary">
                    <Clock className="w-5 h-5 mr-2" />
                    <span>{new Date(filteredEvents[0].date).toLocaleTimeString()}</span>
                  </div>
                  <div className="flex items-center text-nexus-accent">
                    <Users className="w-5 h-5 mr-2" />
                    <span>{filteredEvents[0].participants?.length || 0} participants</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <button
                  onClick={() => joinEvent(filteredEvents[0].id)}
                  disabled={joinedEvents.has(filteredEvents[0].id)}
                  className={`btn-primary text-lg py-4 px-8 ${
                    joinedEvents.has(filteredEvents[0].id) ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {joinedEvents.has(filteredEvents[0].id) ? (
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5" />
                      <span>Joined!</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Plus className="w-5 h-5" />
                      <span>Join Event</span>
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event, index) => (
              <div key={event.id} className={`card-gaming ${index === 0 ? 'opacity-60' : ''}`}>
                <div className="flex items-center justify-between mb-4">
                  <div className={`flex items-center space-x-2 px-3 py-1 rounded-full border ${getEventTypeColor(event.type)}`}>
                    {getEventIcon(event.type)}
                    <span className="font-medium">{event.type}</span>
                  </div>
                  <div className="text-sm text-gray-400">
                    {new Date(event.date).toLocaleDateString()}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                <p className="text-gray-400 mb-4 line-clamp-3">{event.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Date & Time</span>
                    <span>{new Date(event.date).toLocaleString()}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Participants</span>
                    <span className="font-medium">
                      {event.participants?.length || 0}
                      {event.max_participants && ` / ${event.max_participants}`}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Status</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      event.status === 'upcoming' 
                        ? 'bg-nexus-success/20 text-nexus-success'
                        : 'bg-gray-600/20 text-gray-400'
                    }`}>
                      {event.status || 'upcoming'}
                    </span>
                  </div>
                </div>
                
                <button
                  onClick={() => joinEvent(event.id)}
                  disabled={joinedEvents.has(event.id) || index === 0}
                  className={`w-full btn-secondary py-2 ${
                    joinedEvents.has(event.id) || index === 0 
                      ? 'opacity-50 cursor-not-allowed' 
                      : ''
                  }`}
                >
                  {joinedEvents.has(event.id) ? (
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>Joined</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <Plus className="w-4 h-4" />
                      <span>Join Event</span>
                    </div>
                  )}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4 opacity-50" />
            <p className="text-gray-400 text-lg">No events found</p>
            <p className="text-gray-500 text-sm">Check back soon for exciting new events!</p>
          </div>
        )}

        {/* Event Types Info */}
        <div className="grid md:grid-cols-4 gap-6 mt-12">
          <div className="card-gaming text-center">
            <Trophy className="w-12 h-12 text-nexus-accent mx-auto mb-4" />
            <h3 className="text-lg font-bold mb-2">Tournaments</h3>
            <p className="text-gray-400 text-sm">Competitive gaming events with prizes</p>
          </div>
          
          <div className="card-gaming text-center">
            <Star className="w-12 h-12 text-nexus-secondary mx-auto mb-4" />
            <h3 className="text-lg font-bold mb-2">Training</h3>
            <p className="text-gray-400 text-sm">Skill improvement sessions</p>
          </div>
          
          <div className="card-gaming text-center">
            <Users className="w-12 h-12 text-nexus-primary mx-auto mb-4" />
            <h3 className="text-lg font-bold mb-2">Meetings</h3>
            <p className="text-gray-400 text-sm">Community discussions and planning</p>
          </div>
          
          <div className="card-gaming text-center">
            <Calendar className="w-12 h-12 text-nexus-success mx-auto mb-4" />
            <h3 className="text-lg font-bold mb-2">Fun Events</h3>
            <p className="text-gray-400 text-sm">Casual gaming and social activities</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsPage;