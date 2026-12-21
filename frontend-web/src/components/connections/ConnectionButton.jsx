import { useAppData } from '../../context/AppDataContext';
import MiniButton from '../ui/MiniButton';
import { CheckIcon } from '../ui/icons';

// The right action for the current relationship with a person:
// none -> Connect · sent -> Cancel · incoming -> Accept/Decline · connected -> Message
export default function ConnectionButton({ userId, allowRemove = false, className = '' }) {
  const { statusWith, sendRequest, cancelRequest, acceptRequest, declineRequest, removeConnection } = useAppData();
  const status = statusWith(userId);

  if (status === 'self') return null;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {status === 'none' && <MiniButton onClick={() => sendRequest(userId)}>Connect</MiniButton>}

      {status === 'sent' && (
        <MiniButton variant="outline" onClick={() => cancelRequest(userId)}>
          Cancel request
        </MiniButton>
      )}

      {status === 'incoming' && (
        <>
          <MiniButton onClick={() => acceptRequest(userId)}>
            <CheckIcon className="h-3.5 w-3.5" />
            Accept
          </MiniButton>
          <MiniButton variant="outline" onClick={() => declineRequest(userId)}>
            Decline
          </MiniButton>
        </>
      )}

      {status === 'connected' && (
        <>
          <MiniButton variant="soft" href={`#/messages/${userId}`}>
            Message
          </MiniButton>
          {allowRemove && (
            <MiniButton variant="outline" onClick={() => removeConnection(userId)}>
              Remove
            </MiniButton>
          )}
        </>
      )}
    </div>
  );
}