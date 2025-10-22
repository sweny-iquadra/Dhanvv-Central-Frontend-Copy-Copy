import { useState } from 'react';
import { MessageSquare, Mail, MailOpen, Clock, AlertCircle, CheckCircle2, Search, Filter } from 'lucide-react';
import { useLabSelection } from '../contexts/LabSelectionContext';
import { messages } from '../data/labData';

const Communications = () => {
    const { selectedLab } = useLabSelection();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterPriority, setFilterPriority] = useState('All');
    const [filterStatus, setFilterStatus] = useState('All');

    if (!selectedLab) {
        return (
            <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl">
                        <MessageSquare className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Communications</h1>
                        <p className="text-gray-600">Internal messaging and notifications</p>
                    </div>
                </div>
                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-8 text-center">
                    <MessageSquare className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No Laboratory Selected</h3>
                    <p className="text-gray-600">Please select a laboratory from the Dashboard</p>
                </div>
            </div>
        );
    }

    const labMessages = messages.filter(msg => msg.labId === selectedLab.id);

    const filteredMessages = labMessages.filter(msg => {
        const matchesSearch = msg.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
            msg.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
            msg.from.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesPriority = filterPriority === 'All' || msg.priority === filterPriority;
        const matchesStatus = filterStatus === 'All' ||
            (filterStatus === 'Unread' && !msg.read) ||
            (filterStatus === 'Read' && msg.read);
        return matchesSearch && matchesPriority && matchesStatus;
    });

    const unreadCount = labMessages.filter(msg => !msg.read).length;

    const getPriorityBadge = (priority) => {
        const styles = {
            Urgent: 'bg-red-100 text-red-800 border-red-200',
            High: 'bg-orange-100 text-orange-800 border-orange-200',
            Normal: 'bg-blue-100 text-blue-800 border-blue-200'
        };
        return styles[priority] || styles.Normal;
    };

    const getPriorityIcon = (priority) => {
        if (priority === 'Urgent') return <AlertCircle className="w-4 h-4" />;
        if (priority === 'High') return <AlertCircle className="w-4 h-4" />;
        return <CheckCircle2 className="w-4 h-4" />;
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl">
                        <MessageSquare className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Communications</h1>
                        <p className="text-gray-600">{selectedLab.name}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-violet-100 rounded-xl">
                    <Mail className="w-5 h-5 text-violet-600" />
                    <span className="font-semibold text-violet-900">{unreadCount} Unread</span>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-100 text-sm font-medium">Total Messages</p>
                            <p className="text-3xl font-bold mt-1">{labMessages.length}</p>
                        </div>
                        <Mail className="w-12 h-12 text-blue-200 opacity-50" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-violet-100 text-sm font-medium">Unread</p>
                            <p className="text-3xl font-bold mt-1">{unreadCount}</p>
                        </div>
                        <MailOpen className="w-12 h-12 text-violet-200 opacity-50" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-orange-100 text-sm font-medium">High Priority</p>
                            <p className="text-3xl font-bold mt-1">{labMessages.filter(m => m.priority === 'High' || m.priority === 'Urgent').length}</p>
                        </div>
                        <AlertCircle className="w-12 h-12 text-orange-200 opacity-50" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-green-100 text-sm font-medium">Read Messages</p>
                            <p className="text-3xl font-bold mt-1">{labMessages.filter(m => m.read).length}</p>
                        </div>
                        <CheckCircle2 className="w-12 h-12 text-green-200 opacity-50" />
                    </div>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="bg-white rounded-2xl p-4 border-2 border-gray-200">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search messages by subject, content, or sender..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-violet-500"
                        />
                    </div>

                    <div className="flex gap-3">
                        <div className="flex items-center gap-2">
                            <Filter className="w-5 h-5 text-gray-500" />
                            <select
                                value={filterPriority}
                                onChange={(e) => setFilterPriority(e.target.value)}
                                className="px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-violet-500"
                            >
                                <option>All</option>
                                <option>Urgent</option>
                                <option>High</option>
                                <option>Normal</option>
                            </select>
                        </div>

                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-violet-500"
                        >
                            <option>All</option>
                            <option>Unread</option>
                            <option>Read</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Messages List */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    {filteredMessages.length === 0 ? (
                        <div className="text-center py-12">
                            <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500 text-lg">No messages found</p>
                            <p className="text-gray-400 text-sm">Try adjusting your search or filters</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-gray-200">
                            {filteredMessages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`p-6 hover:bg-gray-50 transition-colors ${!msg.read ? 'bg-violet-50/30' : ''}`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`p-3 rounded-xl ${!msg.read ? 'bg-violet-100' : 'bg-gray-100'}`}>
                                            {msg.read ? (
                                                <MailOpen className={`w-6 h-6 ${!msg.read ? 'text-violet-600' : 'text-gray-500'}`} />
                                            ) : (
                                                <Mail className="w-6 h-6 text-violet-600" />
                                            )}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-4 mb-2">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-1">
                                                        <h3 className={`text-lg font-semibold ${!msg.read ? 'text-gray-900' : 'text-gray-700'}`}>
                                                            {msg.subject}
                                                        </h3>
                                                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getPriorityBadge(msg.priority)}`}>
                                                            {getPriorityIcon(msg.priority)}
                                                            {msg.priority}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-4 text-sm text-gray-600">
                                                        <span className="font-medium">From: {msg.from}</span>
                                                        <span>To: {msg.to}</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                                    <Clock className="w-4 h-4" />
                                                    <span>{msg.date} {msg.time}</span>
                                                </div>
                                            </div>
                                            <p className="text-gray-600 leading-relaxed">{msg.message}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Communications;
