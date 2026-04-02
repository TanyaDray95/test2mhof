import { useState, useRef, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import './FamilyChatbot.css';

// Sample questions for quick access
const SAMPLE_QUESTIONS = [
  "Who is Tanaka?",
  "When was Grace born?",
  "Who are the children of Joseph?",
  "Tell me about the Gomba family",
  "Who was Munyeniwa Chivoyo Maveneka?",
  "Where is the Horeka family from?",
  "Tell me about Johannes Chikanda"
];

export default function FamilyChatbot() {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: `👋 Welcome to the Sarirambi Family History Assistant!

I can help you find information about your family history. Just ask me questions like:
• "Who is Tanaka?"
• "When was Grace born?"
• "Who are the children of Joseph?"

I have access to the complete family history document. How can I help you today?`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Search similar chunks in Supabase
  const searchFamilyHistory = async (embedding) => {
    const { data, error } = await supabase
      .rpc('match_family_history_chunks_with_threshold', {
        query_embedding: embedding,
        match_count: 5,
        min_similarity: 0.6
      });

    if (error) {
      console.error('Search error:', error);
      throw error;
    }

    return data || [];
  };

  // Simple keyword-based response when AI is not available
  const generateSimpleResponse = (question, context) => {
    const lowerQuestion = question.toLowerCase();
    const contexts = context.split('\n\n').filter(c => c.length > 50);
    
    const relevantChunks = contexts.filter(chunk => {
      const lowerChunk = chunk.toLowerCase();
      const questionWords = lowerQuestion.split(/\s+/).filter(w => w.length > 3);
      return questionWords.some(word => lowerChunk.includes(word));
    });

    if (relevantChunks.length > 0) {
      return `Based on the family history records:\n\n${relevantChunks.slice(0, 2).join('\n\n')}\n\nIs there anything else you'd like to know about your family history?`;
    }

    return "I found some information in the family records, but I'm having trouble providing a specific answer. Would you like me to search for something more specific?";
  };

  // Fallback AI call using Supabase edge function or direct API
  const callAIWithFallback = async (question, context) => {
    const systemPrompt = `You are a family history assistant for the Sarirambi family. Answer questions ONLY using the provided family history document excerpts. If the answer is not in the provided context, say "I don't have that information in the family records." Be precise — include names, dates, relationships, and locations exactly as stated in the document.

Context from family history document:
${context}`;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, context })
      });

      if (response.ok) {
        const data = await response.json();
        return data.response || data.message || data.content;
      }
    } catch {
      console.log('Edge function not available, trying direct API');
    }

    try {
      const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
      if (!apiKey) {
        return generateSimpleResponse(question, context);
      }

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: question }
          ],
          temperature: 0.3,
          max_tokens: 500
        })
      });

      if (response.ok) {
        const data = await response.json();
        return data.choices[0].message.content;
      }
    } catch (e) {
      console.error('OpenAI API error:', e);
    }

    return generateSimpleResponse(question, context);
  };

  // Handle sending message
  const handleSendMessage = useCallback(async (messageText = input) => {
    if (!messageText.trim() || isLoading) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      let embedding;
      try {
        const embedResponse = await fetch('https://api.openai.com/v1/embeddings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_OPENAI_API_KEY || ''}`
          },
          body: JSON.stringify({
            model: 'text-embedding-3-small',
            input: messageText
          })
        });
        
        if (!embedResponse.ok) {
          throw new Error('Embedding API not available');
        }
        
        const embedData = await embedResponse.json();
        embedding = embedData.data[0].embedding;
      } catch {
        console.log('Using fallback text search');
        const { data: fallbackData } = await supabase
          .from('family_history_chunks')
          .select('id, content, metadata, page_number, section')
          .or(`content.ilike.%${messageText}%,content.ilike.%${messageText.split(' ').slice(0, 3).join('%')}%`)
          .limit(5);
        
        if (fallbackData && fallbackData.length > 0) {
          const aiResponse = await callAIWithFallback(messageText, fallbackData.map(d => d.content).join('\n\n'));
          
          const aiMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: aiResponse,
            sources: fallbackData,
            timestamp: new Date()
          };
          setMessages(prev => [...prev, aiMessage]);
          setIsLoading(false);
          return;
        }
        throw new Error('No relevant information found in family records');
      }

      const searchResults = await searchFamilyHistory(embedding);

      if (!searchResults || searchResults.length === 0) {
        const { data: fuzzyResults } = await supabase
          .from('family_history_chunks')
          .select('id, content, metadata, page_number, section')
          .ilike('content', `%${messageText}%`)
          .limit(5);

        if (fuzzyResults && fuzzyResults.length > 0) {
          const aiResponse = await callAIWithFallback(messageText, fuzzyResults.map(d => d.content).join('\n\n'));
          
          const aiMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: aiResponse,
            sources: fuzzyResults,
            timestamp: new Date()
          };
          setMessages(prev => [...prev, aiMessage]);
        } else {
          throw new Error("I don't have that information in the family records.");
        }
        setIsLoading(false);
        return;
      }

      const aiResponse = await callAIWithFallback(
        messageText,
        searchResults.map(c => c.content).join('\n\n')
      );

      const aiMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        sources: searchResults,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);

    } catch (err) {
      console.error('Chat error:', err);
      setError(err.message || 'Failed to get response. Please try again.');
    } finally {
      setIsLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input, isLoading]);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSampleQuestion = (question) => {
    setInput(question);
    handleSendMessage(question);
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <div className="chatbot-title">
          <span className="chatbot-icon">🏠</span>
          <div>
            <h3>Family History Assistant</h3>
            <p>AI-powered search through your family records</p>
          </div>
        </div>
        <div className="chatbot-status">
          <span className="status-dot"></span>
          <span className="status-text">Online</span>
        </div>
      </div>

      <div className="chatbot-messages">
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`message message-${message.role}`}
          >
            <div className="message-avatar">
              {message.role === 'assistant' ? '📚' : '👤'}
            </div>
            <div className="message-content">
              <div className="message-text">{message.content}</div>
              {message.sources && message.sources.length > 0 && (
                <div className="message-sources">
                  <span className="sources-label">📄 Sources:</span>
                  {message.sources.slice(0, 2).map((source, idx) => (
                    <span key={idx} className="source-tag">
                      Page {source.page_number || '?'}
                    </span>
                  ))}
                </div>
              )}
              <div className="message-time">
                {message.timestamp.toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="message message-assistant">
            <div className="message-avatar">📚</div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="message message-error">
            <div className="error-content">
              ⚠️ {error}
              <button onClick={() => setError(null)}>Dismiss</button>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="sample-questions">
        <span className="sample-label">Try asking:</span>
        {SAMPLE_QUESTIONS.slice(0, 3).map((q, idx) => (
          <button 
            key={idx}
            className="sample-btn"
            onClick={() => handleSampleQuestion(q)}
            disabled={isLoading}
          >
            {q}
          </button>
        ))}
      </div>

      <div className="chatbot-input">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask about your family history..."
          disabled={isLoading}
        />
        <button 
          className="send-btn"
          onClick={() => handleSendMessage()}
          disabled={isLoading || !input.trim()}
        >
          {isLoading ? '⏳' : '➤'}
        </button>
      </div>
    </div>
  );
}
