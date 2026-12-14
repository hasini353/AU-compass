import { AppShell } from './components/layout/AppShell';
import { useConversations } from './hooks/useConversations';
import { HomePage } from './pages/HomePage';

export function App() {
  const {
    conversations,
    activeConversation,
    activeConversationId,
    samplesHidden,
    isGenerating,
    submitQuestion,
    retryMessage,
    setMessageFeedback,
    selectConversation,
    startNewChat,
    clearSamples,
    restoreSamples,
  } = useConversations();

  return (
    <AppShell
      conversations={conversations}
      activeConversationId={activeConversationId}
      samplesHidden={samplesHidden}
      onSelectConversation={selectConversation}
      onNewChat={startNewChat}
      onClearSamples={clearSamples}
      onRestoreSamples={restoreSamples}
    >
      <HomePage
        activeConversation={activeConversation}
        isGenerating={isGenerating}
        onSubmitQuery={submitQuestion}
        onRetryMessage={retryMessage}
        onFeedback={setMessageFeedback}
      />
    </AppShell>
  );
}

export default App;
