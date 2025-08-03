import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import LessonCard from './components/LessonCard';
import SearchAndFilters from './components/SearchAndFilters';
import LessonStats from './components/LessonStats';
import BulkActions from './components/BulkActions';
import LessonModal from './components/LessonModal';

const LifeLessonsArchive = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [selectedLessons, setSelectedLessons] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // grid, list
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Mock data for lessons
  const mockLessons = [
    {
      id: 1,
      title: "The Art of Listening in Relationships",
      excerpt: "After 30 years of marriage, I've learned that the most powerful tool in any relationship isn't speaking—it's truly listening. When someone feels heard, they feel valued, and that's the foundation of all meaningful connections.",
      content: `After 30 years of marriage, I've learned that the most powerful tool in any relationship isn't speaking—it's truly listening. When someone feels heard, they feel valued, and that's the foundation of all meaningful connections. I remember a time early in my marriage when I thought I was being helpful by immediately offering solutions to every problem my spouse shared. What I didn't realize was that most of the time, they didn't want solutions—they wanted understanding.

The breakthrough came during a particularly difficult conversation about work stress. Instead of jumping in with advice, I simply listened. I asked questions like "How did that make you feel?" and "What was the hardest part about that situation?" The relief and gratitude in their eyes taught me more about love than any book ever could.

Here are the key principles I've learned:

1. Listen to understand, not to respond
2. Ask questions that show you care about their experience
3. Validate their feelings before offering any advice
4. Sometimes silence is the most powerful response
5. Remember that being heard is often more valuable than being helped

This lesson has transformed not just my marriage, but my relationships with my children, friends, and colleagues. When you truly listen, you give someone the gift of feeling understood—and that's one of the most precious gifts you can offer another human being.`,
      category: 'Relationships',
      createdAt: '2024-07-20',
      readTime: 4,
      views: 23,
      reactions: 8,
      comments: 3,
      hasAudio: true,
      audioDuration: '6:45',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&h=600&fit=crop',
          caption: 'A quiet moment of connection'
        }
      ]
    },
    {
      id: 2,
      title: "Career Transitions: Embracing Change with Confidence",
      excerpt: "Changing careers at 45 taught me that it's never too late to pursue your passion. The fear of starting over is often greater than the actual challenge of doing it.",
      content: `Changing careers at 45 taught me that it's never too late to pursue your passion. The fear of starting over is often greater than the actual challenge of doing it.

When I decided to leave my corporate job to become a consultant, everyone thought I was having a midlife crisis. The truth was, I was finally having a midlife awakening.

The transition wasn't easy. There were moments of doubt, financial stress, and the constant question of "What if I'm making a huge mistake?" But looking back, it was the best decision I ever made.

Key lessons from my career transition:

1. Your skills are more transferable than you think
2. Network before you need it
3. Financial planning is crucial—save before you leap
4. Embrace being a beginner again
5. Age is an asset, not a liability
6. Passion without planning is just a dream

The most important thing I learned is that regret weighs more than failure. I'd rather try and fail than wonder "what if" for the rest of my life.

To anyone considering a career change: do your homework, plan carefully, but don't let fear keep you from pursuing what truly fulfills you. Life is too short to spend it doing work that doesn't align with your values and passions.`,category: 'Career',createdAt: '2024-07-18',
      readTime: 5,
      views: 31,
      reactions: 12,
      comments: 7,
      hasAudio: false
    },
    {
      id: 3,
      title: "Teaching Children About Money and Values",
      excerpt: "The best financial education I gave my children wasn't about budgeting or investing—it was about understanding the difference between wants and needs, and the value of hard work.",
      content: `The best financial education I gave my children wasn't about budgeting or investing—it was about understanding the difference between wants and needs, and the value of hard work.

When my kids were young, I made a decision that seemed harsh to some: they had to earn their spending money through chores and small jobs around the neighborhood. Some parents thought I was being too strict, but I wanted them to understand that money represents time and effort.

The turning point came when my 12-year-old wanted an expensive video game. Instead of buying it for him, I helped him create a plan to earn the money. It took him six weeks of extra chores, but when he finally bought that game with his own money, the pride on his face was worth more than any lesson I could have taught with words.

Financial wisdom I've passed down:

1. Money is a tool, not a goal
2. Always live below your means
3. Understand compound interest—it's either working for you or against you
4. Generosity is a muscle that needs to be exercised
5. Emergency funds aren't optional
6. Teach by example, not just words

Today, both my children are financially responsible adults who understand the value of money because they learned to earn it. They're generous with others because they learned that true wealth is measured by what you can give, not just what you can get.

The greatest gift you can give your children isn't money—it's the wisdom to manage it well.`,
      category: 'Parenting',
      createdAt: '2024-07-15',
      readTime: 6,
      views: 45,
      reactions: 18,
      comments: 11,
      hasAudio: true,
      audioDuration: '8:12'
    },
    {
      id: 4,
      title: "Finding Peace Through Daily Meditation",excerpt: "Starting a meditation practice at 50 changed my relationship with stress, anxiety, and life itself. It's never too late to find inner peace.",
      content: `Starting a meditation practice at 50 changed my relationship with stress, anxiety, and life itself. It's never too late to find inner peace.

I was skeptical at first. Meditation seemed like something for monks or yoga enthusiasts, not for a busy professional like me. But after a particularly stressful period at work left me feeling burned out and disconnected, I decided to give it a try.

The first few weeks were challenging. My mind raced, I felt restless, and I questioned whether I was doing it "right." But I committed to just 10 minutes each morning, and slowly, something began to shift.

What meditation has taught me:

1. Thoughts are like clouds—they come and go
2. You don't have to believe every thought you think3. Peace isn't the absence of chaos; it's calm within the storm
4. Consistency matters more than duration
5. Meditation is a practice, not a performance
6. The goal isn't to empty your mind, but to observe it

The real transformation came about three months in. During a particularly heated meeting at work, instead of reacting with my usual stress and frustration, I found myself responding with clarity and calm. I could observe my emotions without being controlled by them.

Meditation didn't solve all my problems, but it gave me the tools to handle them with greater wisdom and less suffering. It taught me that happiness isn't found in external circumstances—it's cultivated from within.If you're considering meditation, start small. Even five minutes a day can make a difference. The peace you're seeking isn't somewhere else—it's already within you, waiting to be discovered.`,category: 'Spirituality',createdAt: '2024-07-12',readTime: 5,views: 28,reactions: 14,comments: 6,hasAudio: true,audioDuration: '7:30'
    },
    {
      id: 5,
      title: "The Importance of Regular Health Check-ups",
      excerpt: "A routine check-up saved my life when I was 52. Early detection isn't just about medicine—it's about having more time with the people you love.",
      content: `A routine check-up saved my life when I was 52. Early detection isn't just about medicine—it's about having more time with the people you love.

I was one of those people who avoided doctors unless something was seriously wrong. I felt fine, I was active, and I had that typical male attitude of "if it ain't broke, don't fix it." My wife had been nagging me for years to get regular check-ups, but I always found excuses.

Finally, to get some peace at home, I scheduled a routine physical. I expected to be in and out with a clean bill of health. Instead, some routine blood work revealed early signs of a condition that, left untreated, could have been life-threatening within a few years.

Because we caught it early, treatment was straightforward and successful. But it made me realize how close I came to leaving my family much sooner than necessary, all because of my stubborn avoidance of preventive care.

Health lessons I've learned:

1. Prevention is always easier than treatment
2. Your family needs you healthy and present
3. Regular check-ups are investments in your future
4. Don't ignore your body's signals
5. Health insurance is useless if you don't use it6. Taking care of yourself isn't selfish—it's responsibleNow I'm religious about my annual check-ups, and I encourage everyone I care about to do the same. I've seen too many friends and family members face serious health challenges that could have been prevented or caught earlier.Your health is your most valuable asset. You can't enjoy your wealth, your relationships, or your dreams if you don't have your health. Take care of your body—it's the only place you have to live.

Don't wait for symptoms. Don't wait for tomorrow. Schedule that check-up today. Your future self and your loved ones will thank you.`,
      category: 'Health',
      createdAt: '2024-07-10',
      readTime: 4,
      views: 37,
      reactions: 22,
      comments: 9,
      hasAudio: false
    },
    {
      id: 6,
      title: "Building Wealth Through Patience and Discipline",
      excerpt: "The secret to building wealth isn't about making a lot of money—it's about consistently saving and investing what you have, no matter how small the amount.",
      content: `The secret to building wealth isn't about making a lot of money—it's about consistently saving and investing what you have, no matter how small the amount. When I started my career, I was making barely enough to cover my expenses. But I made a commitment to save 10% of every paycheck, no matter what. Friends thought I was crazy—"You can't afford to save," they said. But I couldn't afford not to.

I started with just $50 a month going into a simple index fund. It didn't feel like much, and for the first few years, the balance seemed to grow painfully slowly. But I stuck with it, increasing my contributions whenever I got a raise.

The magic of compound interest became real to me around year seven. Suddenly, my investments were earning more each year than I was contributing. By year fifteen, the growth was substantial enough that I could see a clear path to financial independence.

Wealth-building principles that worked for me:

1. Pay yourself first—save before you spend
2. Live below your means, not at your means
3. Invest in low-cost index funds for the long term
4. Don't try to time the market
5. Increase your savings rate with every raise
6. Avoid lifestyle inflation
7. Patience is your greatest asset

The biggest mistake I see people make is waiting until they have "enough" to start investing. There's never enough, and there's never a perfect time. The best time to start was yesterday; the second-best time is today. Wealth isn't about driving fancy cars or living in expensive houses. True wealth is having options—the option to retire when you want, to help your children, to pursue your passions, or to weather unexpected storms without financial stress.

Start small, be consistent, and let time work its magic. The habits you build today will determine your financial freedom tomorrow.`,
      category: 'Financial',
      createdAt: '2024-07-08',
      readTime: 6,
      views: 52,
      reactions: 28,
      comments: 15,
      hasAudio: true,
      audioDuration: '9:15'
    }
  ];

  // Mock stats
  const mockStats = {
    totalLessons: 47,
    thisMonth: 6,
    familyViews: 234,
    totalReactions: 89
  };

  // Filter and sort lessons
  const filteredLessons = mockLessons.filter(lesson => {
    const matchesSearch = lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         lesson.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           lesson.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const sortedLessons = [...filteredLessons].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'oldest':
        return new Date(a.createdAt) - new Date(b.createdAt);
      case 'popular':
        return b.reactions - a.reactions;
      case 'views':
        return b.views - a.views;
      case 'alphabetical':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  const handleCreateNew = () => {
    // Navigate to lesson creation or open modal
    console.log('Create new lesson');
  };

  const handleLessonSelect = (lessonId) => {
    setSelectedLessons(prev => 
      prev.includes(lessonId) 
        ? prev.filter(id => id !== lessonId)
        : [...prev, lessonId]
    );
  };

  const handleClearSelection = () => {
    setSelectedLessons([]);
  };

  const handleBulkAction = (action, lessons) => {
    console.log(`Bulk ${action} for lessons:`, lessons);
    setSelectedLessons([]);
  };

  const handleViewLesson = (lesson) => {
    setSelectedLesson(lesson);
    setIsModalOpen(true);
  };

  const handleEditLesson = (lesson) => {
    console.log('Edit lesson:', lesson);
    setIsModalOpen(false);
  };

  const handleShareLesson = (lesson) => {
    console.log('Share lesson:', lesson);
  };

  const handleScheduleLesson = (lesson) => {
    console.log('Schedule lesson:', lesson);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedLesson(null);
  };

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape') {
        if (selectedLessons.length > 0) {
          handleClearSelection();
        } else if (isModalOpen) {
          handleCloseModal();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedLessons.length, isModalOpen]);

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Header */}
      <div className="bg-card border-b border-border velvet-texture">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon name="BookOpen" size={24} className="text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-heading font-bold text-foreground">
                  Life Lessons Archive
                </h1>
                <p className="text-text-secondary mt-1">
                  Preserve your wisdom for future generations
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* View Mode Toggle */}
              <div className="hidden md:flex items-center space-x-1 bg-surface/50 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`
                    p-2 rounded transition-all duration-300
                    ${viewMode === 'grid' ?'bg-primary text-primary-foreground' :'text-text-secondary hover:text-foreground'
                    }
                  `}
                  title="Grid view"
                >
                  <Icon name="Grid3X3" size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`
                    p-2 rounded transition-all duration-300
                    ${viewMode === 'list' ?'bg-primary text-primary-foreground' :'text-text-secondary hover:text-foreground'
                    }
                  `}
                  title="List view"
                >
                  <Icon name="List" size={16} />
                </button>
              </div>

              {/* Stats Toggle */}
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300 stellar-focus"
                title="Toggle stats"
              >
                <Icon name="BarChart3" size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1 space-y-8">
            {/* Search and Filters */}
            <SearchAndFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              sortBy={sortBy}
              onSortChange={setSortBy}
              onCreateNew={handleCreateNew}
            />

            {/* Results Summary */}
            <div className="flex items-center justify-between">
              <div className="text-text-secondary">
                {filteredLessons.length === mockLessons.length ? (
                  <span>Showing all {filteredLessons.length} lessons</span>
                ) : (
                  <span>
                    Showing {filteredLessons.length} of {mockLessons.length} lessons
                  </span>
                )}
              </div>
              
              {selectedLessons.length > 0 && (
                <div className="text-sm text-primary">
                  {selectedLessons.length} lesson{selectedLessons.length !== 1 ? 's' : ''} selected
                </div>
              )}
            </div>

            {/* Lessons Grid/List */}
            <div className={`
              ${viewMode === 'grid' ?'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' :'space-y-4'
              }
            `}>
              {sortedLessons.map((lesson) => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  onEdit={handleEditLesson}
                  onShare={handleShareLesson}
                  onSchedule={handleScheduleLesson}
                  onView={handleViewLesson}
                  isSelected={selectedLessons.includes(lesson.id)}
                  onSelect={handleLessonSelect}
                />
              ))}
            </div>

            {/* Empty State */}
            {sortedLessons.length === 0 && (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-surface/50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icon name="Search" size={32} className="text-text-secondary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                  No lessons found
                </h3>
                <p className="text-text-secondary mb-6">
                  Try adjusting your search terms or filters
                </p>
                <Button
                  variant="outline"
                  iconName="RotateCcw"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar - Desktop */}
          <div className="hidden lg:block w-80">
            <div className="sticky top-24">
              <LessonStats stats={mockStats} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Stats Sidebar */}
      {isSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-card border-l border-border overflow-y-auto animate-slide-in-right">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-heading font-semibold text-foreground">
                  Statistics
                </h2>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-2 rounded-lg text-text-secondary hover:text-foreground hover:bg-surface/50 transition-all duration-300"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>
              <LessonStats stats={mockStats} />
            </div>
          </div>
        </div>
      )}

      {/* Bulk Actions */}
      <BulkActions
        selectedLessons={selectedLessons}
        onClearSelection={handleClearSelection}
        onBulkAction={handleBulkAction}
      />

      {/* Lesson Modal */}
      <LessonModal
        lesson={selectedLesson}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onEdit={handleEditLesson}
        onShare={handleShareLesson}
        onSchedule={handleScheduleLesson}
      />
    </div>
  );
};

export default LifeLessonsArchive;