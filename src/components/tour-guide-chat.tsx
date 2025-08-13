
"use client";

import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Bot, MessageSquare, Send, X } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { ScrollArea } from './ui/scroll-area';
import { handleTourGuideChat } from '@/app/actions';
import { Spinner } from './ui/spinner';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import Image from 'next/image';

type Message = {
    role: 'user' | 'model';
    content: string;
};

export default function TourGuideChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { t, language } = useLanguage();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        const chatHistory = messages.slice(-10); // Keep last 10 messages for context

        const response = await handleTourGuideChat({
            message: input,
            history: chatHistory,
            language: language,
        });

        setIsLoading(false);

        if (response.error) {
            const errorMessage: Message = { role: 'model', content: response.error };
            setMessages(prev => [...prev, errorMessage]);
        } else if (response.answer) {
            const modelMessage: Message = { role: 'model', content: response.answer };
            setMessages(prev => [...prev, modelMessage]);
        }
    };
    
    // Set initial greeting message when chat opens and there are no messages
    const handleOpenChange = (open: boolean) => {
        setIsOpen(open);
        if (open && messages.length === 0) {
            setMessages([{ role: 'model', content: t('chat_greeting') }]);
        }
    }


    return (
        <Popover open={isOpen} onOpenChange={handleOpenChange}>
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <PopoverTrigger asChild>
                            <Button
                                variant="primary"
                                className="fixed bottom-6 right-6 h-20 w-20 rounded-full shadow-lg bg-accent hover:bg-accent/90 p-0"
                            >
                                <Image src="/images/Avo.png" alt="Avo Chat" width={80} height={80} className="rounded-full" />
                            </Button>
                        </PopoverTrigger>
                    </TooltipTrigger>
                    <TooltipContent side="left" className="bg-accent text-accent-foreground">
                        <p>{t('chat_tooltip')}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
            <PopoverContent
                side="top"
                align="end"
                className="w-[350px] sm:w-[400px] p-0 rounded-lg shadow-2xl border-none mr-4 mb-2"
                onInteractOutside={(e) => {
                    // This is a workaround to prevent the popover from closing when clicking inside it,
                    // which can happen due to the way some elements are rendered.
                    e.preventDefault();
                }}
            >
                <Card className="flex flex-col h-[500px] border-none">
                    <CardHeader className="flex flex-row items-center justify-between bg-primary text-primary-foreground rounded-t-lg">
                        <div className="flex items-center gap-2">
                             <Bot className="h-6 w-6" />
                            <CardTitle className="text-lg font-headline">Chat with Avo</CardTitle>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-8 w-8 hover:bg-primary/80">
                            <X className="h-5 w-5" />
                        </Button>
                    </CardHeader>
                    <CardContent className="flex-1 p-4 overflow-hidden">
                        <ScrollArea className="h-full pr-4">
                            <div className="space-y-4">
                                {messages.map((message, index) => (
                                    <div
                                        key={index}
                                        className={`flex items-end gap-2 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div
                                            className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                                                message.role === 'user'
                                                ? 'bg-primary text-primary-foreground'
                                                : 'bg-muted'
                                            }`}
                                        >
                                            {message.content}
                                        </div>
                                    </div>
                                ))}
                                {isLoading && (
                                     <div className="flex justify-start">
                                         <div className="bg-muted rounded-lg px-3 py-2">
                                            <Spinner className="w-5 h-5"/>
                                         </div>
                                    </div>
                                )}
                            </div>
                        </ScrollArea>
                    </CardContent>
                    <CardFooter>
                        <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
                            <Input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={t('chat_placeholder')}
                                disabled={isLoading}
                                className="flex-1"
                            />
                            <Button type="submit" size="icon" disabled={isLoading || !input.trim()} className="bg-accent hover:bg-accent/90">
                                <Send className="h-4 w-4 text-accent-foreground" />
                            </Button>
                        </form>
                    </CardFooter>
                </Card>
            </PopoverContent>
        </Popover>
    );
}
