import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Play, Settings, FileText } from 'lucide-react';
import { InterviewRole, Difficulty } from '../../types/interview';

interface SetupForm {
  role: InterviewRole;
  difficulty: Difficulty;
  jobDescription: string;
  name: string;
  experience: string;
}

interface InterviewSetupProps {
  onStart: (config: SetupForm) => void;
}

export const InterviewSetup = ({ onStart }: InterviewSetupProps) => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<SetupForm>({
    defaultValues: {
      role: 'frontend',
      difficulty: 'medium',
      jobDescription: '',
      name: '',
      experience: '1-2',
    },
  });

  const watchedRole = watch('role');

  const roles = [
    { value: 'hr' as const, label: 'HR & Behavioral', icon: '👥' },
    { value: 'frontend' as const, label: 'Frontend Developer', icon: '🎨' },
    { value: 'backend' as const, label: 'Backend Developer', icon: '⚙️' },
    { value: 'fullstack' as const, label: 'Fullstack Developer', icon: '🚀' },
    { value: 'data-analyst' as const, label: 'Data Analyst', icon: '📊' },
    { value: 'system-design' as const, label: 'System Design', icon: '🏗️' },
    { value: 'campus-placement' as const, label: 'Campus Placement', icon: '🎓' },
  ];

  const difficulties = [
    { value: 'easy' as const, label: 'Easy', description: 'Basic concepts & fundamentals' },
    { value: 'medium' as const, label: 'Medium', description: 'Practical scenarios & problem-solving' },
    { value: 'hard' as const, label: 'Hard', description: 'Advanced topics & complex scenarios' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-2xl p-8"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-16 h-16 bg-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-4"
          >
            <Settings size={32} className="text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-white mb-2">Setup Your Interview</h1>
          <p className="text-slate-300">Configure your personalized practice session</p>
        </div>

        <form onSubmit={handleSubmit(onStart)} className="space-y-6">
          {/* Personal Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">Your Name</label>
              <input
                {...register('name', { required: 'Name is required' })}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-violet-400"
                placeholder="Enter your name"
              />
              {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-white mb-2">Experience</label>
              <select
                {...register('experience')}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-violet-400"
              >
                <option value="0-1">0-1 years (Fresher)</option>
                <option value="1-2">1-2 years</option>
                <option value="2-5">2-5 years</option>
                <option value="5+">5+ years</option>
              </select>
            </div>
          </div>

          {/* Interview Role */}
          <div>
            <label className="block text-sm font-medium text-white mb-4">Interview Role</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {roles.map((role) => (
                <motion.label
                  key={role.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`
                    flex flex-col items-center p-4 rounded-lg cursor-pointer transition-all
                    ${watchedRole === role.value 
                      ? 'bg-violet-600 border-violet-400' 
                      : 'bg-white/5 border-white/20 hover:bg-white/10'
                    } border-2
                  `}
                >
                  <input
                    {...register('role')}
                    type="radio"
                    value={role.value}
                    className="sr-only"
                  />
                  <span className="text-2xl mb-2">{role.icon}</span>
                  <span className="text-white text-sm text-center font-medium">{role.label}</span>
                </motion.label>
              ))}
            </div>
          </div>

          {/* Difficulty Level */}
          <div>
            <label className="block text-sm font-medium text-white mb-4">Difficulty Level</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {difficulties.map((diff) => (
                <motion.label
                  key={diff.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`
                    flex flex-col p-4 rounded-lg cursor-pointer transition-all border-2
                    ${watch('difficulty') === diff.value 
                      ? 'bg-violet-600 border-violet-400' 
                      : 'bg-white/5 border-white/20 hover:bg-white/10'
                    }
                  `}
                >
                  <input
                    {...register('difficulty')}
                    type="radio"
                    value={diff.value}
                    className="sr-only"
                  />
                  <span className="text-white font-semibold mb-1">{diff.label}</span>
                  <span className="text-slate-300 text-sm">{diff.description}</span>
                </motion.label>
              ))}
            </div>
          </div>

          {/* Job Description */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Job Description (Optional)
            </label>
            <textarea
              {...register('jobDescription')}
              rows={4}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-violet-400"
              placeholder="Paste the job description here for personalized questions..."
            />
          </div>

          {/* Start Button */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-3 shadow-lg shadow-violet-500/25"
          >
            <Play size={24} />
            Start Interview Practice
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};