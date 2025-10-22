import { AlertTriangle, X } from 'lucide-react';

const ConfirmationDialog = ({ isOpen, title, message, onConfirm, onCancel, confirmText = 'Confirm', cancelText = 'Cancel', type = 'danger' }) => {
    if (!isOpen) return null;

    const typeStyles = {
        danger: {
            bg: 'from-red-600 to-red-700',
            hover: 'hover:from-red-700 hover:to-red-800',
            icon: 'text-red-600'
        },
        warning: {
            bg: 'from-yellow-600 to-yellow-700',
            hover: 'hover:from-yellow-700 hover:to-yellow-800',
            icon: 'text-yellow-600'
        },
        info: {
            bg: 'from-blue-600 to-blue-700',
            hover: 'hover:from-blue-700 hover:to-blue-800',
            icon: 'text-blue-600'
        }
    };

    const styles = typeStyles[type] || typeStyles.danger;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-200">
                {/* Icon and Close */}
                <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 rounded-full bg-red-100`}>
                            <AlertTriangle className={`w-8 h-8 ${styles.icon}`} />
                        </div>
                        <button
                            onClick={onCancel}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <X className="w-5 h-5 text-gray-500" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="space-y-3">
                        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
                        <p className="text-gray-600 leading-relaxed">{message}</p>
                    </div>
                </div>

                {/* Actions */}
                <div className="bg-gray-50 px-6 py-4 flex gap-3">
                    <button
                        onClick={onCancel}
                        className="flex-1 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
                    >
                        {cancelText}
                    </button>
                    <button
                        onClick={onConfirm}
                        className={`flex-1 py-3 bg-gradient-to-r ${styles.bg} ${styles.hover} text-white rounded-lg font-semibold transition-all shadow-lg`}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationDialog;
