import React, { useState } from 'react';
import axios from 'axios';
import { 
  UserPlus, Shield, Star, Gamepad2, Clock, 
  MessageSquare, Award, CheckCircle, AlertCircle 
} from 'lucide-react';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

const RecruitmentPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    full_name: '',
    roblox_username: '',
    age: '',
    discord_username: '',
    experience_level: 'Beginner',
    favorite_games: [],
    motivation: '',
    availability: 'Daily'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const robloxGames = [
    'Adopt Me!', 'Brookhaven', 'Tower of Hell', 'Piggy', 'Arsenal',
    'Jailbreak', 'Murder Mystery 2', 'Phantom Forces', 'Bloxburg', 'Flee the Facility'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleGameToggle = (game) => {
    setFormData(prev => ({
      ...prev,
      favorite_games: prev.favorite_games.includes(game)
        ? prev.favorite_games.filter(g => g !== game)
        : [...prev.favorite_games, game]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/api/members/register`, {
        ...formData,
        age: parseInt(formData.age)
      });
      
      setSubmitStatus({ type: 'success', message: 'Registration successful! Welcome to Nexus Team!' });
      setFormData({
        username: '', email: '', password: '', full_name: '', roblox_username: '',
        age: '', discord_username: '', experience_level: 'Beginner',
        favorite_games: [], motivation: '', availability: 'Daily'
      });
    } catch (error) {
      setSubmitStatus({ 
        type: 'error', 
        message: error.response?.data?.detail || 'Registration failed. Please try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="section-title">Join Nexus Team</h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Ready to become part of Indonesia's elite Roblox gaming community? 
            Complete your registration below and start your journey with us!
          </p>
          
          {/* Requirements */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="card-gaming text-center">
              <Shield className="w-12 h-12 text-nexus-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Commitment</h3>
              <p className="text-gray-400 text-sm">Active participation in community activities</p>
            </div>
            <div className="card-gaming text-center">
              <Star className="w-12 h-12 text-nexus-secondary mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Skill Level</h3>
              <p className="text-gray-400 text-sm">All levels welcome - we provide training</p>
            </div>
            <div className="card-gaming text-center">
              <Award className="w-12 h-12 text-nexus-accent mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Sportsmanship</h3>
              <p className="text-gray-400 text-sm">Respectful and positive gaming attitude</p>
            </div>
          </div>
        </div>

        <div className="card-gaming max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Status Messages */}
            {submitStatus && (
              <div className={`p-4 rounded-lg flex items-center space-x-3 ${
                submitStatus.type === 'success' 
                  ? 'bg-nexus-success/20 border border-nexus-success/30' 
                  : 'bg-nexus-error/20 border border-nexus-error/30'
              }`}>
                {submitStatus.type === 'success' 
                  ? <CheckCircle className="w-5 h-5 text-nexus-success" />
                  : <AlertCircle className="w-5 h-5 text-nexus-error" />
                }
                <span className={submitStatus.type === 'success' ? 'text-nexus-success' : 'text-nexus-error'}>
                  {submitStatus.message}
                </span>
              </div>
            )}

            {/* Basic Information */}
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <UserPlus className="w-5 h-5 text-nexus-primary mr-2" />
                Basic Information
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleInputChange}
                    className="input-gaming w-full"
                    required
                    placeholder="Your real name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Username *</label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    className="input-gaming w-full"
                    required
                    placeholder="Your unique username"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-gaming w-full"
                    required
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Password *</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="input-gaming w-full"
                    required
                    placeholder="Strong password"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Age *</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    className="input-gaming w-full"
                    required
                    min="13"
                    max="50"
                    placeholder="Your age"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Roblox Username *</label>
                  <input
                    type="text"
                    name="roblox_username"
                    value={formData.roblox_username}
                    onChange={handleInputChange}
                    className="input-gaming w-full"
                    required
                    placeholder="Your Roblox username"
                  />
                </div>
              </div>
            </div>

            {/* Gaming Information */}
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Gamepad2 className="w-5 h-5 text-nexus-secondary mr-2" />
                Gaming Information
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Experience Level</label>
                  <select
                    name="experience_level"
                    value={formData.experience_level}
                    onChange={handleInputChange}
                    className="input-gaming w-full"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Expert">Expert</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Availability</label>
                  <select
                    name="availability"
                    value={formData.availability}
                    onChange={handleInputChange}
                    className="input-gaming w-full"
                  >
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Weekends">Weekends Only</option>
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Discord Username (Optional)</label>
                <input
                  type="text"
                  name="discord_username"
                  value={formData.discord_username}
                  onChange={handleInputChange}
                  className="input-gaming w-full"
                  placeholder="YourName#1234"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">Favorite Roblox Games (Select all that apply)</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {robloxGames.map((game) => (
                    <button
                      key={game}
                      type="button"
                      onClick={() => handleGameToggle(game)}
                      className={`p-2 rounded-lg text-sm transition-all ${
                        formData.favorite_games.includes(game)
                          ? 'bg-nexus-primary text-white'
                          : 'bg-nexus-dark/50 border border-nexus-primary/30 text-gray-300 hover:border-nexus-primary/60'
                      }`}
                    >
                      {game}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Motivation */}
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <MessageSquare className="w-5 h-5 text-nexus-accent mr-2" />
                Tell Us About Yourself
              </h3>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Why do you want to join Nexus Team? *
                </label>
                <textarea
                  name="motivation"
                  value={formData.motivation}
                  onChange={handleInputChange}
                  className="input-gaming w-full h-32 resize-none"
                  required
                  placeholder="Tell us about your gaming experience, goals, and why you want to be part of our community..."
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`btn-primary text-lg py-4 px-8 ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Submitting...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <UserPlus className="w-5 h-5" />
                    <span>Join Nexus Team</span>
                  </div>
                )}
              </button>
              
              <p className="text-sm text-gray-400 mt-4">
                By registering, you agree to follow our community guidelines and code of conduct.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RecruitmentPage;