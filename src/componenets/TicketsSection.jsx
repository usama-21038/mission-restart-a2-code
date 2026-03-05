import React, { useEffect, useState } from 'react';
import Card from './Card';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const TicketsSection = ({ onStatusChange }) => {
    const [cards, setCards] = useState([]);
    const [selectedCards, setSelectedCards] = useState([]);
    const [inProgressCount, setInProgressCount] = useState(0);
    const [resolvedCount, setResolvedCount] = useState(0);
    const [resolvedCards, setResolvedCards] = useState([]);

    useEffect(() => {
        fetch('/data.json')
            .then(res => res.json())
            .then(data => {
                setCards(data);
                setInProgressCount(0); // Default value is zero
                setResolvedCount(0); // Default value is zero
            });
    }, []);

    // Notify Banner to update counts
    useEffect(() => {
        if (onStatusChange) {
            onStatusChange(inProgressCount, resolvedCount);
        }
    }, [inProgressCount, resolvedCount, onStatusChange]);

    const handleCardClick = (card) => {
        // Prevent duplicate selection
        if (!selectedCards.some(c => c.id === card.id) && !resolvedCards.some(c => c.id === card.id)) {
            setSelectedCards(prev => [...prev, card]);
            setCards(prev => prev.filter(c => c.id !== card.id));
            setInProgressCount(c => c + 1);
            toast.success('Successfully selected the card!');
        }
    };

    const handleComplete = (card) => {
        setResolvedCards(prev => [...prev, card]);
        setSelectedCards(prev => prev.filter(c => c.id !== card.id));
        setResolvedCount(c => c + 1);
        setInProgressCount(c => c - 1);
        toast.success('Task resolved!');
    };

    return (
        <div className='bg-gray-200'>
            <ToastContainer />
            <div className='max-w-11/12 mx-auto flex flex-col md:flex-row gap-10 lg:gap-20 justify-between'>
                {/* left side */}
                <div className='left-side flex-1'>
                    <h1 className='font-bold text-2xl text-gray-600 mb-5'>Customer Tickets</h1>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8'>
                        {cards.map(card => (
                            <div key={card.id} onClick={() => handleCardClick(card)} style={{ cursor: 'pointer' }}>
                                <Card card={{
                                    title: card.title,
                                    status: card.status,
                                    description: card.description,
                                    id: card.id,
                                    user: card.customer,
                                    date: new Date(card.createdAt).toLocaleDateString(),
                                    priority: card.priority
                                }} />
                            </div>
                        ))}
                    </div>
                </div>
                {/* right side */}
                <div className='right-side mb-5 md:w-1/3'>
                    <div>
                        <h1 className='font-bold text-2xl text-gray-600 mb-5'>Task Status</h1>
                        {selectedCards.length > 0 ? (
                            selectedCards.map(card => (
                                <div key={card.id} className="bg-white rounded-lg shadow p-4 mb-4">
                                    <h2 className="font-semibold text-md text-gray-900 mb-2">{card.title}</h2>
                                    <button className="bg-green-600 text-white w-full py-2 rounded font-semibold" onClick={() => handleComplete(card)}>Complete</button>
                                </div>
                            ))
                        ) : (
                            <p className='text-gray-400'>Select a ticket to add to Task Status</p>
                        )}
                    </div>
                    <div>
                        <h1 className='font-bold text-2xl text-gray-600 mb-5'>Resolved Task</h1>
                        {resolvedCards.length > 0 ? (
                            resolvedCards.map(card => (
                                <div key={card.id} className="bg-blue-100 rounded-lg p-3 mb-2">
                                    <span className="text-gray-800 text-sm font-medium">{card.title}</span>
                                </div>
                            ))
                        ) : (
                            <p className='text-gray-400'>No resolved tasks yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TicketsSection;