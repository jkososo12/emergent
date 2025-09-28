import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Trophy, Medal, Crown, Star, Target, 
  TrendingUp, Users, Award, Zap 
} from 'lucide-react';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

const LeaderboardsPage = () => {
  const [leaderboards, setLeaderboards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGame, setSelectedGame] = useState('all');

  useEffect(() => {
    fetchLeaderboards();
  }, []);

  const fetchLeaderboards = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/leaderboards`);
      setLeaderboards(response.data.leaderboards);
    } catch (error) {
      console.error('Error fetching leaderboards:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPositionIcon = (position) => {
    switch (position) {
      case 1: return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2: return <Medal className="w-6 h-6 text-gray-400" />;
      case 3: return <Award className="w-6 h-6 text-amber-600" />;
      default: return <Star className="w-5 h-5 text-nexus-primary" />;
    }
  };

  const getPositionStyle = (position) => {
    switch (position) {
      case 1: return 'bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 border-yellow-500/30';
      case 2: return 'bg-gradient-to-r from-gray-400/20 to-gray-500/20 border-gray-400/30';
      case 3: return 'bg-gradient-to-r from-amber-600/20 to-amber-700/20 border-amber-600/30';
      default: return 'bg-nexus-dark/50 border-nexus-primary/20';
    }
  };

  // Sample leaderboard data (since we might not have real data yet)
  const sampleLeaderboards = [
    {
      id: '1',
      member_id: 'member1',
      game_name: 'Arsenal',
      score: 2450,
      achievement: 'Master Marksman',
      date: new Date().toISOString(),
      member_name: 'ProGamer99',
      rank: 1
    },
    {
      id: '2',
      member_id: 'member2',
      game_name: 'Arsenal',
      score: 2380,
      achievement: 'Sharpshooter',
      date: new Date().toISOString(),
      member_name: 'EliteSniper',
      rank: 2
    },
    {
      id: '3',
      member_id: 'member3',
      game_name: 'Tower of Hell',
      score: 1850,
      achievement: 'Speed Runner',
      date: new Date().toISOString(),
      member_name: 'FastClimber',
      rank: 3
    },
    {
      id: '4',
      member_id: 'member4',
      game_name: 'Jailbreak',
      score: 1720,
      achievement: 'Master Escape Artist',
      date: new Date().toISOString(),
      member_name: 'EscapeMaster',
      rank: 4
    },
    {
      id: '5',
      member_id: 'member5',
      game_name: 'Phantom Forces',
      score: 1650,
      achievement: 'Combat Veteran',
      date: new Date().toISOString(),
      member_name: 'TacticalPro',
      rank: 5
    }
  ];

  const displayLeaderboards = leaderboards.length > 0 ? leaderboards : sampleLeaderboards;
  const games = ['all', ...new Set(displayLeaderboards.map(entry => entry.game_name))];
  const filteredLeaderboards = selectedGame === 'all' 
    ? displayLeaderboards 
    : displayLeaderboards.filter(entry => entry.game_name === selectedGame);

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-nexus-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading leaderboards...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="section-title">Leaderboards</h1>
          <p className="text-xl text-gray-300 mb-8">
            See who's dominating the Roblox gaming scene in Nexus Team
          </p>
        </div>

        {/* Game Filter */}
        <div className="card-gaming mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center">
              <Target className="w-5 h-5 text-nexus-primary mr-2" />
              Filter by Game
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {games.map((game) => (
              <button
                key={game}
                onClick={() => setSelectedGame(game)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedGame === game
                    ? 'bg-nexus-primary text-white'
                    : 'bg-nexus-dark/50 border border-nexus-primary/30 text-gray-300 hover:border-nexus-primary/60'
                }`}
              >
                {game === 'all' ? 'All Games' : game}
              </button>
            ))}
          </div>
        </div>

        {/* Top 3 Podium */}
        {filteredLeaderboards.length >= 3 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-center mb-8 flex items-center justify-center">
              <Crown className="w-6 h-6 text-yellow-500 mr-2" />
              Top Champions
            </h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {/* Second Place */}
              <div className="order-2 md:order-1">
                <div className={`card-gaming text-center ${getPositionStyle(2)}`}>
                  <div className="flex justify-center mb-4">
                    {getPositionIcon(2)}
                  </div>
                  <div className="w-20 h-20 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{filteredLeaderboards[1].member_name || 'Player 2'}</h3>
                  <p className="text-gray-400 mb-2">{filteredLeaderboards[1].game_name}</p>
                  <div className="text-2xl font-bold text-gray-400 mb-2">{filteredLeaderboards[1].score}</div>
                  <p className="text-sm text-gray-500">{filteredLeaderboards[1].achievement}</p>
                </div>
              </div>

              {/* First Place */}
              <div className="order-1 md:order-2 transform md:scale-110">
                <div className={`card-gaming text-center ${getPositionStyle(1)}`}>
                  <div className="flex justify-center mb-4">
                    {getPositionIcon(1)}
                  </div>
                  <div className="w-24 h-24 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                    <Users className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{filteredLeaderboards[0].member_name || 'Champion'}</h3>
                  <p className="text-gray-400 mb-2">{filteredLeaderboards[0].game_name}</p>
                  <div className="text-3xl font-bold text-yellow-500 mb-2">{filteredLeaderboards[0].score}</div>
                  <p className="text-sm text-yellow-600">{filteredLeaderboards[0].achievement}</p>
                </div>
              </div>

              {/* Third Place */}
              <div className="order-3">
                <div className={`card-gaming text-center ${getPositionStyle(3)}`}>
                  <div className="flex justify-center mb-4">
                    {getPositionIcon(3)}
                  </div>
                  <div className="w-20 h-20 bg-gradient-to-r from-amber-600 to-amber-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{filteredLeaderboards[2].member_name || 'Player 3'}</h3>
                  <p className="text-gray-400 mb-2">{filteredLeaderboards[2].game_name}</p>
                  <div className="text-2xl font-bold text-amber-600 mb-2">{filteredLeaderboards[2].score}</div>
                  <p className="text-sm text-amber-700">{filteredLeaderboards[2].achievement}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Full Leaderboard */}
        <div className="card-gaming">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center">
              <Trophy className="w-6 h-6 text-nexus-primary mr-2" />
              Full Rankings
            </h2>
            <div className="flex items-center text-sm text-gray-400">
              <TrendingUp className="w-4 h-4 mr-1" />
              Updated Daily
            </div>
          </div>

          {filteredLeaderboards.length > 0 ? (
            <div className="space-y-4">
              {filteredLeaderboards.map((entry, index) => {
                const position = index + 1;
                return (
                  <div
                    key={entry.id}
                    className={`flex items-center justify-between p-4 rounded-lg border ${getPositionStyle(position)}`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-10 h-10">
                        {position <= 3 ? getPositionIcon(position) : (
                          <div className="w-8 h-8 bg-nexus-primary/20 rounded-full flex items-center justify-center">
                            <span className="text-nexus-primary font-bold text-sm">{position}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="w-12 h-12 bg-gradient-to-r from-nexus-primary to-nexus-secondary rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      
                      <div>
                        <h3 className="font-bold text-lg">{entry.member_name || `Player ${position}`}</h3>
                        <p className="text-gray-400 text-sm">{entry.game_name}</p>
                        <p className="text-nexus-primary text-xs">{entry.achievement}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-nexus-primary">{entry.score}</div>
                      <div className="text-gray-400 text-sm">points</div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <Trophy className="w-16 h-16 text-gray-400 mx-auto mb-4 opacity-50" />
              <p className="text-gray-400 text-lg">No leaderboard entries yet</p>
              <p className="text-gray-500 text-sm">Be the first to claim the top spot!</p>
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mt-12">
          <div className="card-gaming text-center">
            <Crown className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
            <div className="text-2xl font-bold text-yellow-500">
              {filteredLeaderboards.filter(e => e.rank === 1).length || 1}
            </div>
            <div className="text-gray-400">Champions</div>
          </div>
          
          <div className="card-gaming text-center">
            <Zap className="w-12 h-12 text-nexus-primary mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-primary">
              {Math.max(...filteredLeaderboards.map(e => e.score), 0)}
            </div>
            <div className="text-gray-400">Highest Score</div>
          </div>
          
          <div className="card-gaming text-center">
            <Target className="w-12 h-12 text-nexus-secondary mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-secondary">
              {games.length - 1}
            </div>
            <div className="text-gray-400">Games Tracked</div>
          </div>
          
          <div className="card-gaming text-center">
            <Users className="w-12 h-12 text-nexus-accent mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-accent">
              {new Set(filteredLeaderboards.map(e => e.member_id)).size || 5}
            </div>
            <div className="text-gray-400">Active Players</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardsPage;