import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Users, Search, Filter, Calendar, Star, 
  Trophy, Gamepad2, Crown, Shield 
} from 'lucide-react';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

const MembersPage = () => {
  const [members, setMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterExperience, setFilterExperience] = useState('all');

  useEffect(() => {
    fetchMembers();
  }, []);

  useEffect(() => {
    filterMembers();
  }, [members, searchTerm, filterRole, filterExperience]);

  const fetchMembers = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/members`);
      setMembers(response.data.members);
    } catch (error) {
      console.error('Error fetching members:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterMembers = () => {
    let filtered = members;

    if (searchTerm) {
      filtered = filtered.filter(member => 
        member.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.roblox_username.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterRole !== 'all') {
      filtered = filtered.filter(member => member.role === filterRole);
    }

    if (filterExperience !== 'all') {
      filtered = filtered.filter(member => member.experience_level === filterExperience);
    }

    setFilteredMembers(filtered);
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'leader': return <Crown className="w-5 h-5 text-nexus-accent" />;
      case 'admin': return <Shield className="w-5 h-5 text-nexus-secondary" />;
      default: return <Star className="w-5 h-5 text-nexus-primary" />;
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'leader': return 'text-nexus-accent';
      case 'admin': return 'text-nexus-secondary';
      default: return 'text-nexus-primary';
    }
  };

  const getExperienceColor = (level) => {
    switch (level) {
      case 'Expert': return 'bg-nexus-accent/20 text-nexus-accent';
      case 'Intermediate': return 'bg-nexus-secondary/20 text-nexus-secondary';
      default: return 'bg-nexus-primary/20 text-nexus-primary';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-nexus-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading members...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="section-title">Our Members</h1>
          <p className="text-xl text-gray-300 mb-8">
            Meet the elite gamers who make Nexus Team extraordinary
          </p>
          
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-4 text-lg">
              <div className="flex items-center">
                <Users className="w-6 h-6 text-nexus-primary mr-2" />
                <span className="font-bold text-nexus-primary">{members.length}</span>
                <span className="text-gray-400 ml-1">Total Members</span>
              </div>
            </div>
          </div>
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
                  placeholder="Search members by name or username..."
                  className="input-gaming w-full pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            {/* Role Filter */}
            <div className="md:w-48">
              <select
                className="input-gaming w-full"
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
              >
                <option value="all">All Roles</option>
                <option value="leader">Leaders</option>
                <option value="admin">Admins</option>
                <option value="member">Members</option>
              </select>
            </div>
            
            {/* Experience Filter */}
            <div className="md:w-48">
              <select
                className="input-gaming w-full"
                value={filterExperience}
                onChange={(e) => setFilterExperience(e.target.value)}
              >
                <option value="all">All Levels</option>
                <option value="Expert">Expert</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Beginner">Beginner</option>
              </select>
            </div>
          </div>
        </div>

        {/* Members Grid */}
        {filteredMembers.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMembers.map((member) => (
              <div key={member.id} className="card-gaming">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-nexus-primary to-nexus-secondary rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{member.username}</h3>
                      <p className="text-gray-400 text-sm">{member.full_name}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {getRoleIcon(member.role)}
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Role</span>
                    <span className={`font-medium capitalize ${getRoleColor(member.role)}`}>
                      {member.role}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Roblox</span>
                    <span className="font-medium">{member.roblox_username}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Experience</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getExperienceColor(member.experience_level)}`}>
                      {member.experience_level}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Points</span>
                    <div className="flex items-center space-x-1">
                      <Trophy className="w-4 h-4 text-nexus-accent" />
                      <span className="font-bold text-nexus-accent">{member.points || 0}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Joined</span>
                    <span className="text-sm">{new Date(member.join_date).toLocaleDateString()}</span>
                  </div>
                  
                  {member.availability && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Available</span>
                      <span className="text-sm font-medium text-nexus-primary">{member.availability}</span>
                    </div>
                  )}
                  
                  {member.favorite_games && member.favorite_games.length > 0 && (
                    <div className="mt-4">
                      <div className="text-gray-400 text-sm mb-2">Favorite Games</div>
                      <div className="flex flex-wrap gap-1">
                        {member.favorite_games.slice(0, 3).map((game, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-nexus-primary/20 text-nexus-primary text-xs rounded-full"
                          >
                            {game}
                          </span>
                        ))}
                        {member.favorite_games.length > 3 && (
                          <span className="px-2 py-1 bg-gray-600 text-gray-300 text-xs rounded-full">
                            +{member.favorite_games.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4 opacity-50" />
            <p className="text-gray-400 text-lg">No members found matching your search criteria</p>
          </div>
        )}

        {/* Member Stats */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="card-gaming text-center">
            <Crown className="w-12 h-12 text-nexus-accent mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-accent">
              {members.filter(m => m.role === 'leader').length}
            </div>
            <div className="text-gray-400">Leaders</div>
          </div>
          
          <div className="card-gaming text-center">
            <Shield className="w-12 h-12 text-nexus-secondary mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-secondary">
              {members.filter(m => m.role === 'admin').length}
            </div>
            <div className="text-gray-400">Admins</div>
          </div>
          
          <div className="card-gaming text-center">
            <Star className="w-12 h-12 text-nexus-primary mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-primary">
              {members.filter(m => m.role === 'member').length}
            </div>
            <div className="text-gray-400">Active Members</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MembersPage;