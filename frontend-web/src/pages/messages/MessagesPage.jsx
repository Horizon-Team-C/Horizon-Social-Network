import { useAppData } from '../../context/AppDataContext';
import ConversationList from '../../components/messages/ConversationList';
import ChatWindow from '../../components/messages/ChatWindow';
import EmptyState from '../../components/ui/EmptyState';
import MiniButton from '../../components/ui/MiniButton';

const PANEL = 'min-h-0 flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#DBE5F7]';

// Desktop: list + chat side by side. Phone: one at a time (the URL decides which).
export default function MessagesPage({ param }) {
  const { statusWith } = useAppData();
  const canChat = Boolean(param) && statusWith(param) === 'connected';

  return (
    <div className="grid h-[calc(100dvh-10.5rem)] grid-rows-[minmax(0,1fr)] gap-4 lg:h-[calc(100dvh-3rem)] lg:grid-cols-[320px_minmax(0,1fr)]">
      <div className={`${param ? 'hidden lg:flex' : 'flex'} ${PANEL}`}>
        <ConversationList activeId={param} />
      </div>

      <div className={`${param ? 'flex' : 'hidden lg:flex'} ${PANEL}`}>
        {canChat ? (
          <ChatWindow key={param} otherId={param} />
        ) : (
          <div className="flex flex-1 items-center justify-center p-4">
            <EmptyState
              className="w-full max-w-md ring-0"
              title={param ? 'You can only chat with connections' : 'Pick a conversation'}
              text={
                param
                  ? 'Send a connection request first, then you can message each other.'
                  : 'Choose someone from the list to start chatting.'
              }
            >
              {param && <MiniButton href="#/connections">Find people</MiniButton>}
              {param && (
                <MiniButton variant="outline" href="#/messages">
                  Back to messages
                </MiniButton>
              )}
            </EmptyState>
          </div>
        )}
      </div>
    </div>
  );
}