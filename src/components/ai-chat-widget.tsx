'use client';

import { useState, useEffect, useRef } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { MessageCircle, Send, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getAiRecommendation, type ChatState } from '@/app/actions';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

type Message = {
  id: number;
  sender: 'user' | 'ai';
  text: string;
};

const initialMessages: Message[] = [
  {
    id: 1,
    sender: 'ai',
    text: 'Greeting Traveler. I have analyzed your biometric profile. Would you like to view the "Cybernetic Algiers" itinerary?',
  },
  {
    id: 2,
    sender: 'user',
    text: 'Show me historical sites first.',
  },
];

const initialState: ChatState = {
  userMessage: null,
  aiMessage: null,
  error: null,
  timestamp: Date.now(),
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-primary hover:text-white transition-colors" disabled={pending}>
      <Send className="h-4 w-4" />
    </Button>
  );
}

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [state, formAction] = useFormState(getAiRecommendation, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.timestamp > initialState.timestamp) {
      if (state.error) {
        toast({
          variant: "destructive",
          title: "Transmission Error",
          description: state.error,
        });
      } else {
        if (state.userMessage) {
          setMessages(prev => [
            ...prev,
            { id: Date.now(), sender: 'user', text: state.userMessage },
          ]);
        }
        if (state.aiMessage) {
           setTimeout(() => {
             setMessages(prev => [
                ...prev,
                { id: Date.now() + 1, sender: 'ai', text: state.aiMessage as string },
            ]);
           }, 500);
        }
      }
    }
  }, [state, toast]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);
  
  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formAction(formData);
    formRef.current?.reset();
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
      {isOpen && (
        <div className="backdrop-blur-xl bg-slate-900/65 w-80 rounded-2xl p-4 border border-primary/30 hidden lg:block animate-in fade-in-0 slide-in-from-bottom-5 duration-300">
          <div className="flex items-center gap-3 mb-4 pb-3 border-b border-white/10">
            <div className="relative w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border border-primary/40">
              <Bot className="text-primary animate-pulse" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent"></div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-primary tracking-widest uppercase">TIM-G4D INTERFACE</div>
              <div className="text-[9px] text-white/40 uppercase">Awaiting coordinates...</div>
            </div>
          </div>
          <div ref={chatContainerRef} className="space-y-4 h-48 overflow-y-auto mb-4 pr-2 custom-scrollbar">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={cn(
                  'rounded-lg p-3 text-xs leading-relaxed border-l-2',
                  msg.sender === 'ai' ? 'bg-white/5 text-white/80 border-primary/50' : 'bg-primary/10 text-primary border-primary self-end ml-6'
                )}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <form ref={formRef} onSubmit={handleFormSubmit} className="relative">
            <Input
              name="query"
              className="w-full bg-black/40 border-primary/20 rounded-lg py-2 pl-3 pr-10 text-[10px] tracking-widest focus:ring-1 focus:ring-primary outline-none uppercase placeholder:text-white/20 h-auto"
              placeholder="TRANSMIT MESSAGE..."
              type="text"
            />
            <SubmitButton />
          </form>
        </div>
      )}

      <Button
        size="icon"
        className="w-16 h-16 rounded-full bg-primary text-background-dark shadow-2xl flex items-center justify-center hover:scale-110 transition-transform relative group"
        onClick={() => setIsOpen(prev => !prev)}
        aria-label="Toggle AI Chat"
      >
        <MessageCircle className="h-8 w-8" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full border-2 border-background-dark animate-bounce"></span>
        <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20 group-hover:opacity-40"></div>
      </Button>
    </div>
  );
}
