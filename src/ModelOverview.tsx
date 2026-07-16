import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function ModelOverview() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-8 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Tasks
        </Link>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">About This App</h1>
        <p className="text-gray-500 mb-8">A simple, intuitive todo list — no accounts, no complexity.</p>

        <div className="space-y-6">
          <section className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">What It Does</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              This app helps you track daily tasks. You add what you need to do, check things off
              as you complete them, and delete tasks you no longer need. Pending and completed
              tasks are kept in separate sections so you always know what's left.
            </p>
          </section>

          <section className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">How to Use It</h2>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex gap-2">
                <span className="text-blue-600 font-medium shrink-0">1.</span>
                <span><strong className="text-gray-800">Add a task</strong> — type what you need to do in the input field and click Add (or press Enter). It appears in the Pending section.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 font-medium shrink-0">2.</span>
                <span><strong className="text-gray-800">Complete a task</strong> — click the circle checkbox next to a pending task. It gets a strikethrough and moves to the Completed section.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 font-medium shrink-0">3.</span>
                <span><strong className="text-gray-800">Un-complete a task</strong> — click the green checkmark on a completed task to send it back to Pending.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 font-medium shrink-0">4.</span>
                <span><strong className="text-gray-800">Delete a task</strong> — hover over any task and click the trash icon that appears on the right. This permanently removes it.</span>
              </li>
            </ul>
          </section>

          <section className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Main Features</h2>
            <ul className="list-disc list-inside space-y-1.5 text-sm text-gray-600">
              <li>Add new tasks instantly</li>
              <li>Toggle tasks between pending and completed</li>
              <li>Delete tasks you no longer need</li>
              <li>Clear separation between pending and completed tasks</li>
              <li>Task counts at a glance</li>
              <li>Empty-state guidance when lists are empty</li>
              <li>Works on desktop, tablet, and mobile</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
