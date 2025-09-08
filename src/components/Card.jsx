'use client';

const Card = ({ title, value, icon: Icon, className = '' }) => {
  return (
    <div className={`p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-sm ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <p className="mt-2 text-3xl font-semibold text-gray-900 dark:text-white">{value}</p>
        </div>
        {Icon && (
          <div className="p-3 rounded-full bg-blue-50 dark:bg-blue-900/20">
            <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
