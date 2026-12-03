import UserNotFoundIcon from "./icons/UserNotFoundIcon";

export default function EmptyClientsCard() {
  return (
    <div className="max-w-md mx-auto rounded-2xl bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800 p-6 text-center">
      {/* SVG Container */}
      <div className="mx-auto w-32 h-32 mb-4">
        <UserNotFoundIcon />
      </div>

      {/* Title */}
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
        No clients found
      </h2>

      {/* Description */}
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
        Try adjusting your search or add a new client to get started.
      </p>

      {/* CTA */}
      <button className="mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
        + Add Client
      </button>
    </div>
  );
}
