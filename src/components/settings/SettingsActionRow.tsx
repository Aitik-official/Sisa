'use client';

interface SettingsActionRowProps {
  onCancel: () => void;
  onSave: () => void;
  saveText?: string;
  cancelText?: string;
  isSaving?: boolean;
  disabled?: boolean;
}

export default function SettingsActionRow({
  onCancel,
  onSave,
  saveText = 'Save Changes',
  cancelText = 'Cancel',
  isSaving = false,
  disabled = false,
}: SettingsActionRowProps) {
  return (
    <div className="mt-8 flex flex-col sm:flex-row items-center justify-end gap-3 pt-6 border-t border-gray-200 w-full">
      <button
        onClick={onCancel}
        disabled={disabled || isSaving}
        className="w-full sm:w-auto px-4 py-2 rounded-lg font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition-colors disabled:opacity-50"
      >
        {cancelText}
      </button>
      <button
        onClick={onSave}
        disabled={disabled || isSaving}
        className="w-full sm:w-auto px-4 py-2 rounded-lg font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {isSaving && (
          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        {saveText}
      </button>
    </div>
  );
}
