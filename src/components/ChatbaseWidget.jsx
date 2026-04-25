import { useEffect } from 'react';

const ChatbaseWidget = () => {
  useEffect(() => {
    const chatbotId = import.meta.env.VITE_CHATBASE_BOT_ID;

    if (!chatbotId || chatbotId === 'YOUR_CHATBOT_ID') {
      console.warn('Chatbase Bot ID is missing. Please set VITE_CHATBASE_BOT_ID in your .env file.');
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://www.chatbase.co/embed.min.js';
    script.setAttribute('chatbotId', chatbotId);
    script.setAttribute('domain', 'www.chatbase.co');
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      // Clean up script on unmount if necessary
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
      // Chatbase might add other elements (like the iframe and bubble) 
      // which might stay if not manually removed, but usually it's fine 
      // for a global widget.
    };
  }, []);

  return null; // This component doesn't render anything itself
};

export default ChatbaseWidget;
