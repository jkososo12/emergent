import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Image, Camera, Eye, Heart, Share2, 
  Download, Filter, Search, Grid, 
  Calendar, User, X 
} from 'lucide-react';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

const GalleryPage = () => {
  const [gallery, setGallery] = useState([]);
  const [filteredGallery, setFilteredGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    fetchGallery();
  }, []);

  useEffect(() => {
    filterGallery();
  }, [gallery, searchTerm]);

  const fetchGallery = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/gallery`);
      setGallery(response.data.gallery);
    } catch (error) {
      console.error('Error fetching gallery:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterGallery = () => {
    let filtered = gallery;

    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredGallery(filtered);
  };

  // Sample gallery data with our gaming images
  const sampleGallery = [
    {
      id: '1',
      title: 'Epic Gaming Setup',
      description: 'Ultimate gaming battlestation for Roblox tournaments',
      image_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e',
      member_id: 'member1',
      uploaded_at: new Date().toISOString(),
      member_name: 'ProGamer99',
      likes: 45
    },
    {
      id: '2', 
      title: 'Team Gaming Session',
      description: 'Nexus Team members in action during our weekly tournament',
      image_url: 'https://images.unsplash.com/photo-1725272532764-183d164c722b',
      member_id: 'member2',
      uploaded_at: new Date(Date.now() - 86400000).toISOString(),
      member_name: 'EliteGamer',
      likes: 67
    },
    {
      id: '3',
      title: 'Gaming Arena',
      description: 'Our dedicated gaming space with retro arcade vibes',
      image_url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420',
      member_id: 'member3',
      uploaded_at: new Date(Date.now() - 172800000).toISOString(),
      member_name: 'ArcadeMaster',
      likes: 32
    },
    {
      id: '4',
      title: 'Modern Gaming Setup',
      description: 'Clean and modern setup perfect for competitive play',
      image_url: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575',
      member_id: 'member4',
      uploaded_at: new Date(Date.now() - 259200000).toISOString(),
      member_name: 'TechNinja',
      likes: 28
    },
    {
      id: '5',
      title: 'Community Gaming',
      description: 'Group gaming session during our community event',
      image_url: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg',
      member_id: 'member5',
      uploaded_at: new Date(Date.now() - 345600000).toISOString(),
      member_name: 'CommunityLead',
      likes: 54
    },
    {
      id: '6',
      title: 'Elite Gamer',
      description: 'One of our top players in their gaming zone',
      image_url: 'https://images.unsplash.com/photo-1725272333962-b8c0b20788cc',
      member_id: 'member6',
      uploaded_at: new Date(Date.now() - 432000000).toISOString(),
      member_name: 'ProPlayer',
      likes: 41
    },
    {
      id: '7',
      title: 'Gaming Focus',
      description: 'Intense focus during competitive matches',
      image_url: 'https://images.unsplash.com/photo-1725272480173-c858b5acbc82',
      member_id: 'member7',
      uploaded_at: new Date(Date.now() - 518400000).toISOString(),
      member_name: 'FocusedGamer',
      likes: 37
    },
    {
      id: '8',
      title: 'Action Gaming',
      description: 'High-intensity gaming moment captured',
      image_url: 'https://images.unsplash.com/photo-1534423861386-85a16f5d13fd',
      member_id: 'member8',
      uploaded_at: new Date(Date.now() - 604800000).toISOString(),
      member_name: 'ActionHero',
      likes: 29
    }
  ];

  const displayGallery = filteredGallery.length > 0 || gallery.length > 0 
    ? (filteredGallery.length > 0 ? filteredGallery : gallery)
    : sampleGallery.filter(item => 
        !searchTerm || item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-nexus-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading gallery...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="section-title">Community Gallery</h1>
          <p className="text-xl text-gray-300 mb-8">
            Showcasing the best moments from our Nexus Team gaming community
          </p>
        </div>

        {/* Search and Filters */}
        <div className="card-gaming mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search gallery..."
                  className="input-gaming w-full pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-gray-400">
                <Grid className="w-5 h-5 mr-2" />
                <span>{displayGallery.length} Images</span>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        {displayGallery.length > 0 && (
          <div className="card-gaming mb-8 bg-gradient-to-r from-nexus-primary/10 to-nexus-secondary/10 border-nexus-primary/30">
            <div className="flex items-center mb-4">
              <Camera className="w-6 h-6 text-nexus-primary mr-2" />
              <h2 className="text-2xl font-bold">Featured</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative group overflow-hidden rounded-xl">
                <img 
                  src={displayGallery[0].image_url} 
                  alt={displayGallery[0].title}
                  className="w-full h-64 object-cover transform transition duration-500 group-hover:scale-110 cursor-pointer"
                  onClick={() => setSelectedImage(displayGallery[0])}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nexus-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between">
                      <Eye className="w-6 h-6 text-white" />
                      <div className="flex space-x-2">
                        <Heart className="w-5 h-5 text-red-500" />
                        <span className="text-white text-sm">{displayGallery[0].likes}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-4">{displayGallery[0].title}</h3>
                <p className="text-gray-300 mb-4">{displayGallery[0].description}</p>
                <div className="space-y-2">
                  <div className="flex items-center text-nexus-primary">
                    <User className="w-5 h-5 mr-2" />
                    <span>{displayGallery[0].member_name || 'Community Member'}</span>
                  </div>
                  <div className="flex items-center text-gray-400">
                    <Calendar className="w-5 h-5 mr-2" />
                    <span>{new Date(displayGallery[0].uploaded_at).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center text-red-500">
                    <Heart className="w-5 h-5 mr-2" />
                    <span>{displayGallery[0].likes} likes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Gallery Grid */}
        {displayGallery.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayGallery.map((item, index) => (
              <div key={item.id} className={`card-gaming p-0 overflow-hidden ${index === 0 ? 'opacity-60' : ''}`}>
                <div className="relative group">
                  <img 
                    src={item.image_url} 
                    alt={item.title}
                    className="w-full h-48 object-cover transform transition duration-300 group-hover:scale-105 cursor-pointer"
                    onClick={() => setSelectedImage(item)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-nexus-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center justify-between">
                        <div className="flex space-x-3">
                          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                            <Eye className="w-4 h-4 text-white" />
                          </button>
                          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                            <Share2 className="w-4 h-4 text-white" />
                          </button>
                          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                            <Download className="w-4 h-4 text-white" />
                          </button>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4 text-red-500" />
                          <span className="text-white text-sm">{item.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">{item.description}</p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-nexus-primary">
                      <User className="w-4 h-4 mr-1" />
                      <span>{item.member_name || 'Member'}</span>
                    </div>
                    <div className="text-gray-400">
                      {new Date(item.uploaded_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Image className="w-16 h-16 text-gray-400 mx-auto mb-4 opacity-50" />
            <p className="text-gray-400 text-lg">No images found</p>
            <p className="text-gray-500 text-sm">Be the first to share your gaming moments!</p>
          </div>
        )}

        {/* Image Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="max-w-4xl max-h-[90vh] relative">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 rounded-full p-2 z-10"
              >
                <X className="w-6 h-6 text-white" />
              </button>
              
              <img 
                src={selectedImage.image_url} 
                alt={selectedImage.title}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{selectedImage.title}</h3>
                <p className="text-gray-300 mb-3">{selectedImage.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center text-nexus-primary">
                      <User className="w-4 h-4 mr-1" />
                      <span>{selectedImage.member_name || 'Member'}</span>
                    </div>
                    <div className="text-gray-400">
                      {new Date(selectedImage.uploaded_at).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-red-500">
                    <Heart className="w-4 h-4" />
                    <span>{selectedImage.likes} likes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Gallery Stats */}
        <div className="grid md:grid-cols-4 gap-6 mt-12">
          <div className="card-gaming text-center">
            <Camera className="w-12 h-12 text-nexus-primary mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-primary">{displayGallery.length}</div>
            <div className="text-gray-400">Total Images</div>
          </div>
          
          <div className="card-gaming text-center">
            <Heart className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <div className="text-2xl font-bold text-red-500">
              {displayGallery.reduce((sum, item) => sum + (item.likes || 0), 0)}
            </div>
            <div className="text-gray-400">Total Likes</div>
          </div>
          
          <div className="card-gaming text-center">
            <User className="w-12 h-12 text-nexus-secondary mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-secondary">
              {new Set(displayGallery.map(item => item.member_id)).size}
            </div>
            <div className="text-gray-400">Contributors</div>
          </div>
          
          <div className="card-gaming text-center">
            <Eye className="w-12 h-12 text-nexus-accent mx-auto mb-4" />
            <div className="text-2xl font-bold text-nexus-accent">
              {(displayGallery.reduce((sum, item) => sum + (item.likes || 0), 0) * 3).toLocaleString()}
            </div>
            <div className="text-gray-400">Total Views</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;