import { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { firstName, greeting } from '../../lib/format';
import PageHeader from '../../components/layout/PageHeader';
import Tabs from '../../components/ui/Tabs';
import EmptyState from '../../components/ui/EmptyState';
import MiniButton from '../../components/ui/MiniButton';
import Composer from '../../components/feed/Composer';
import PostCard from '../../components/feed/PostCard';

const TABS = [
  { key: 'all', label: 'Everyone' },
  { key: 'connections', label: 'Connections' },
  { key: 'clubs', label: 'My clubs' },
];

export default function HomePage() {
  const { me, posts, myClubs, connectionsOf, addPost } = useAppData();
  const [tab, setTab] = useState('all');

  const friends = connectionsOf(me.id);
  const myClubIds = myClubs.map((c) => c.id);

  const visible = [...posts]
    .sort((a, b) => b.createdAt - a.createdAt)
    .filter((post) => {
      if (tab === 'connections') return post.authorId === me.id || friends.includes(post.authorId);
      if (tab === 'clubs') return post.clubId && myClubIds.includes(post.clubId);
      return true;
    });

  return (
    <div>
      <PageHeader
        title="Home"
        subtitle={`${greeting()}, ${firstName(me.fullName)}. Here is what is happening on campus.`}
      />

      {/* mb-12 leaves room for Hoot to peek over the composer */}
      <Tabs tabs={TABS} value={tab} onChange={setTab} label="Feed filter" className="mb-12" />

      <Composer user={me} clubs={myClubs} onPost={addPost} className="mb-5" />

      <div className="space-y-4">
        {visible.length === 0 ? (
          <EmptyState
            title={tab === 'clubs' ? 'No club news yet' : 'Nothing here yet'}
            text={
              tab === 'clubs'
                ? 'Join a club to see its announcements in your feed.'
                : 'Connect with classmates and teachers to fill your feed.'
            }
          >
            <MiniButton href={tab === 'clubs' ? '#/clubs' : '#/connections'}>
              {tab === 'clubs' ? 'Browse clubs' : 'Find people'}
            </MiniButton>
          </EmptyState>
        ) : (
          visible.map((post, i) => (
            <div key={post.id} className="app-rise" style={{ '--app-delay': `${Math.min(i, 6) * 50}ms` }}>
              <PostCard post={post} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}