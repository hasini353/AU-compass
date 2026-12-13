import { ChatComposer } from '../components/chat/ChatComposer';

export function HomePage() {
  return (
    <>
      <div className="app-shell__center" aria-hidden="true" />
      <div className="app-shell__bottom">
        <ChatComposer />
      </div>
    </>
  );
}
