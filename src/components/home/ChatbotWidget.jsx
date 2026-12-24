import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { sendChatMessage } from '../../services/api';

const INITIAL_MESSAGES = [
    {
        type: 'bot',
        text: 'Halo! Perkenalkan saya Luna, asisten AI yang siap membantu Anda menjawab pertanyaan mengenai menu makanan dan kandungan gizi MBG hari ini.',
        time: '02:22 AM'
    }
];

const formatCurrentTime = () =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

function ChatbotWidget() {
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);

    const chatPopupRef = useRef(null);
    const chatBodyRef = useRef(null);
    const toggleBtnRef = useRef(null);

    useEffect(() => {
        if (chatBodyRef.current) {
            chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!isChatOpen) return;
            const clickedInsidePopup = chatPopupRef.current?.contains(e.target);
            const clickedToggle = toggleBtnRef.current?.contains(e.target);
            if (!clickedInsidePopup && !clickedToggle) {
                setIsChatOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isChatOpen]);

    const handleSendMessage = async () => {
        const userMessage = inputValue.trim();
        if (!userMessage || isTyping) return;

        setMessages(prev => [...prev, {
            type: 'user',
            text: userMessage,
            time: formatCurrentTime()
        }]);
        setInputValue('');
        setIsTyping(true);

        try {
            const data = await sendChatMessage(userMessage);
            setMessages(prev => [...prev, {
                type: 'bot',
                text: data.reply,
                time: formatCurrentTime()
            }]);
        } catch {
            setMessages(prev => [...prev, {
                type: 'bot',
                text: 'Terjadi kesalahan saat mengambil data dari AI.',
                time: formatCurrentTime()
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <>
            <div
                ref={chatPopupRef}
                className={`chat-popup ${isChatOpen ? 'show' : ''}`}
                id="chatPopup"
            >
                <div style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    marginBottom: '10px'
                }}>
                    <button
                        type="button"
                        onClick={() => setIsChatOpen(prev => !prev)}
                        style={{
                            background: 'rgba(255,255,255,0.3)',
                            border: 'none',
                            borderRadius: '50%',
                            width: '30px',
                            height: '30px',
                            cursor: 'pointer',
                            fontSize: '16px',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold'
                        }}
                    >
                        ✕
                    </button>
                </div>
                <div ref={chatBodyRef} className="chat-body-custom" id="chatBody">
                    {messages.map((msg, index) => (
                        <div key={index} className={`msg-row ${msg.type}`}>
                            {msg.type === 'bot' ? (
                                <>
                                    <div className="avatar-circle">
                                        <img src="assets/img/chatbot.png" alt="bot" />
                                    </div>
                                    <div className="msg-content">
                                        <div className="msg-meta">Luna <span>{msg.time}</span></div>
                                        <div className="msg-bubble">
                                            <ReactMarkdown>{msg.text}</ReactMarkdown>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="msg-content">
                                        <div className="msg-meta text-right">You <span>{msg.time}</span></div>
                                        <div className="msg-bubble user-bg">{msg.text}</div>
                                    </div>
                                    <div className="avatar-circle">
                                        <img src="assets/img/joktit.png" alt="you" />
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                    {isTyping && (
                        <div className="msg-row bot">
                            <div className="avatar-circle">
                                <img src="assets/img/chatbot.png" alt="bot" />
                            </div>
                            <div className="msg-content">
                                <div className="msg-meta">Luna <span>{formatCurrentTime()}</span></div>
                                <div className="msg-bubble typing-indicator">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                <div className="chat-footer-new">
                    <div className="input-pill">
                        <input
                            type="text"
                            placeholder="Kirim Pesan"
                            id="chatInput"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSendMessage();
                            }}
                        />
                        <button className="btn-send-green" type="button" onClick={handleSendMessage}>
                            <span className="arrow-up">↑</span>
                        </button>
                    </div>
                </div>
            </div>
            {!isChatOpen && (
                <button
                    ref={toggleBtnRef}
                    type="button"
                    className="chat-toggle-btn"
                    onClick={() => setIsChatOpen(true)}
                >
                    <img src="assets/img/circle.png" alt="bot" />
                </button>
            )}
        </>
    );
}

export default ChatbotWidget;
