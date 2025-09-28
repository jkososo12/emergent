import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Server, Wifi, WifiOff, Users, Globe, 
  Play, Settings, Search, Filter, 
  Activity, Clock, Shield 
} from 'lucide-react';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

const ServersPage = () => {
  const [servers, setServers] = useState([]);
  const [filteredServers, setFilteredServers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterGame, setFilterGame] = useState('all');

  useEffect(() => {
    fetchServers();
  }, []);

  useEffect(() => {
    filterServers();
  }, [servers, searchTerm, filterStatus, filterGame]);

  const fetchServers = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/servers`);
      setServers(response.data.servers);
    } catch (error) {
      console.error('Error fetching servers:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterServers = () => {
    let filtered = servers;

    if (searchTerm) {
      filtered = filtered.filter(server => 
        server.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        server.game_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        server.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(server => server.status === filterStatus);
    }

    if (filterGame !== 'all') {
      filtered = filtered.filter(server => server.game_name === filterGame);
    }

    setFilteredServers(filtered);
  };

  // Sample server data
  const sampleServers = [
    {
      id: '1',
      name: 'Nexus Arsenal Pro',
      game_name: 'Arsenal',
      server_url: 'https://www.roblox.com/games/286090429/Arsenal',
      description: 'Elite competitive Arsenal server for skilled players only. Regular tournaments and events.',
      max_players: 32,
      current_players: 24,
      status: 'Online',
      uptime: '99.8%',
      location: 'Singapore',
      created_at: new Date(Date.now() - 2592000000).toISOString()
    },
    {
      id: '2',
      name: 'Tower of Hell Elite',
      game_name: 'Tower of Hell',
      server_url: 'https://www.roblox.com/games/1962086868/Tower-of-Hell',
      description: 'Challenging tower climbing with custom maps and speed run competitions.',
      max_players: 20,
      current_players: 18,
      status: 'Online',
      uptime: '99.5%',
      location: 'Japan',
      created_at: new Date(Date.now() - 1728000000).toISOString()
    },
    {
      id: '3',
      name: 'Jailbreak Heroes',
      game_name: 'Jailbreak',
      server_url: 'https://www.roblox.com/games/606849621/Jailbreak',
      description: 'Premium Jailbreak experience with custom features and regular events.',
      max_players: 30,
      current_players: 0,
      status: 'Maintenance',
      uptime: '98.7%',
      location: 'Hong Kong',
      created_at: new Date(Date.now() - 2160000000).toISOString()
    },
    {
      id: '4',
      name: 'Phantom Forces Pro',
      game_name: 'Phantom Forces',
      server_url: 'https://www.roblox.com/games/292439477/Phantom-Forces',
      description: 'Tactical FPS server for competitive matches and clan wars.',
      max_players: 24,
      current_players: 16,
      status: 'Online',
      uptime: '99.9%',
      location: 'Singapore',
      created_at: new Date(Date.now() - 3456000000).toISOString()
    },
    {
      id: '5',
      name: 'Murder Mystery Elite',
      game_name: 'Murder Mystery 2',
      server_url: 'https://www.roblox.com/games/142823291/Murder-Mystery-2',
      description: 'Premium Murder Mystery server with exclusive maps and custom game modes.',
      max_players: 16,
      current_players: 8,
      status: 'Online',
      uptime: '99.2%',
      location: 'Tokyo',
      created_at: new Date(Date.now() - 1296000000).toISOString()
    },
    {
      id: '6',
      name: 'Adopt Me Paradise',
      game_name: 'Adopt Me!',
      server_url: 'https://www.roblox.com/games/920587237/Adopt-Me',
      description: 'Family-friendly Adopt Me server with special events and rare pets.',
      max_players: 48,
      current_players: 42,
      status: 'Online',
      uptime: '98.9%',
      location: 'Seoul',
      created_at: new Date(Date.now() - 864000000).toISOString()
    }
  ];

  const displayServers = filteredServers.length > 0 || servers.length > 0 
    ? (filteredServers.length > 0 ? filteredServers : servers)
    : sampleServers.filter(server => {
        let matches = true;
        if (searchTerm) {
          matches = server.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                   server.game_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                   server.description.toLowerCase().includes(searchTerm.toLowerCase());
        }
        if (filterStatus !== 'all') {
          matches = matches && server.status === filterStatus;
        }
        if (filterGame !== 'all') {
          matches = matches && server.game_name === filterGame;
        }
        return matches;
      });

  const games = ['all', ...new Set(sampleServers.map(server => server.game_name))];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Online': return <Wifi className="w-5 h-5 text-green-500" />;
      case 'Offline': return <WifiOff className="w-5 h-5 text-red-500" />;
      case 'Maintenance': return <Settings className="w-5 h-5 text-yellow-500" />;
      default: return <Server className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Online': return 'text-green-500 bg-green-500/20';
      case 'Offline': return 'text-red-500 bg-red-500/20';
      case 'Maintenance': return 'text-yellow-500 bg-yellow-500/20';
      default: return 'text-gray-500 bg-gray-500/20';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-nexus-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading servers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="section-title">Game Servers</h1>
          <p className="text-xl text-gray-300 mb-8">
            Connect to our premium Roblox game servers for the ultimate gaming experience
          </p>
        </div>

        {/* Filters */}
        <div className="card-gaming mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search servers..."
                  className="input-gaming w-full pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            {/* Status Filter */}
            <div>
              <select
                className="input-gaming w-full"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
            
            {/* Game Filter */}
            <div>
              <select
                className="input-gaming w-full"
                value={filterGame}
                onChange={(e) => setFilterGame(e.target.value)}
              >
                <option value="all">All Games</option>
                {games.slice(1).map(game => (
                  <option key={game} value={game}>{game}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Server Status Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card-gaming text-center">
            <Wifi className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <div className="text-2xl font-bold text-green-500">
              {displayServers.filter(s => s.status === 'Online').length}
            </div>
            <div className="text-gray-400">Online Servers</div>
          </div>
          
          <div className="card-gaming text-center">
            <Users className="w-12 h-12 text-nexus-primary mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-primary">
              {displayServers.reduce((sum, s) => sum + (s.current_players || 0), 0)}
            </div>
            <div className="text-gray-400">Active Players</div>
          </div>
          
          <div className="card-gaming text-center">
            <Globe className="w-12 h-12 text-nexus-secondary mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-secondary">
              {new Set(displayServers.map(s => s.game_name)).size}
            </div>
            <div className="text-gray-400">Game Types</div>
          </div>
          
          <div className="card-gaming text-center">
            <Activity className="w-12 h-12 text-nexus-accent mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-accent">99.5%</div>
            <div className="text-gray-400">Avg Uptime</div>
          </div>
        </div>

        {/* Servers Grid */}
        {displayServers.length > 0 ? (
          <div className="space-y-6">
            {displayServers.map((server) => (
              <div key={server.id} className="card-gaming">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Server Info */}
                  <div className="md:col-span-2">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-2xl font-bold">{server.name}</h3>
                          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getStatusColor(server.status)}`}>
                            {getStatusIcon(server.status)}
                            <span className="font-medium">{server.status}</span>
                          </div>
                        </div>
                        <p className="text-nexus-primary font-medium text-lg">{server.game_name}</p>
                        <p className="text-gray-400 mt-2">{server.description}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-gray-400">Players</div>
                        <div className="font-bold">
                          {server.current_players || 0} / {server.max_players}
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-400">Uptime</div>
                        <div className="font-bold text-green-500">{server.uptime || '99%'}</div>
                      </div>
                      <div>
                        <div className="text-gray-400">Location</div>
                        <div className="font-bold">{server.location || 'Asia'}</div>
                      </div>
                      <div>
                        <div className="text-gray-400">Created</div>
                        <div className="font-bold">
                          {new Date(server.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Server Actions */}
                  <div className="flex flex-col justify-center space-y-4">
                    {/* Player Count Bar */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-gray-400">Server Load</span>
                        <span className="font-medium">
                          {Math.round(((server.current_players || 0) / server.max_players) * 100)}%
                        </span>
                      </div>
                      <div className="w-full bg-nexus-dark/50 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-nexus-primary to-nexus-secondary h-2 rounded-full transition-all duration-300"
                          style={{ 
                            width: `${Math.min(((server.current_players || 0) / server.max_players) * 100, 100)}%` 
                          }}
                        ></div>
                      </div>
                    </div>
                    
                    <a
                      href={server.server_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn-primary w-full py-3 text-center flex items-center justify-center space-x-2 ${
                        server.status !== 'Online' ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''
                      }`}
                    >
                      <Play className="w-5 h-5" />
                      <span>Join Server</span>
                    </a>
                    
                    <button className="btn-secondary w-full py-2 flex items-center justify-center space-x-2">
                      <Shield className="w-4 h-4" />
                      <span>Server Info</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Server className="w-16 h-16 text-gray-400 mx-auto mb-4 opacity-50" />
            <p className="text-gray-400 text-lg">No servers found</p>
            <p className="text-gray-500 text-sm">Try adjusting your search criteria</p>
          </div>
        )}

        {/* Quick Connect Section */}
        <div className="card-gaming mt-12 bg-gradient-to-r from-nexus-primary/10 to-nexus-secondary/10 border-nexus-primary/30">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4 flex items-center justify-center">
              <Globe className="w-6 h-6 text-nexus-primary mr-2" />
              Quick Connect
            </h2>
            <p className="text-gray-300 mb-6">
              Jump directly into our most popular games with one click
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {['Arsenal', 'Tower of Hell', 'Jailbreak', 'Phantom Forces', 'Murder Mystery 2', 'Adopt Me!'].map((game) => (
                <button
                  key={game}
                  className="card-gaming hover:border-nexus-primary/50 transition-all text-center p-4"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-nexus-primary to-nexus-secondary rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Play className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-sm font-medium">{game}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServersPage;