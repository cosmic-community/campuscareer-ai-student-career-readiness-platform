// Utility functions for the application

// Format readiness score as percentage
export function formatReadinessScore(score?: number): string {
  if (score === undefined || score === null) {
    return 'N/A';
  }
  return `${Math.round(score)}%`;
}

// Get readiness level text based on score
export function getReadinessLevel(score?: number): string {
  if (score === undefined || score === null) {
    return 'Not Assessed';
  }
  if (score >= 80) return 'Career Ready';
  if (score >= 60) return 'Good Progress';
  if (score >= 40) return 'Getting Started';
  return 'Needs Improvement';
}

// Get color class for readiness score
export function getReadinessColor(score?: number): string {
  if (score === undefined || score === null) {
    return 'text-gray-400';
  }
  if (score >= 80) return 'text-success';
  if (score >= 60) return 'text-primary-500';
  if (score >= 40) return 'text-warning';
  return 'text-danger';
}

// Format date string
export function formatDate(dateString?: string): string {
  if (!dateString) return 'N/A';
  
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch (error) {
    return dateString;
  }
}

// Get category color
export function getCategoryColor(categoryKey?: string): string {
  const colors: Record<string, string> = {
    resume: 'bg-primary-100 text-primary-700',
    interview: 'bg-secondary-100 text-secondary-700',
    networking: 'bg-green-100 text-green-700',
    skills: 'bg-purple-100 text-purple-700',
  };
  
  return colors[categoryKey || ''] || 'bg-gray-100 text-gray-700';
}

// Get priority badge color
export function getPriorityColor(priorityKey?: string): string {
  const colors: Record<string, string> = {
    high: 'bg-danger text-white',
    medium: 'bg-warning text-white',
    low: 'bg-gray-400 text-white',
  };
  
  return colors[priorityKey || ''] || 'bg-gray-400 text-white';
}

// Truncate text with ellipsis
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

// Calculate interview average score
export function calculateAverageInterviewScore(scores: number[]): number {
  if (scores.length === 0) return 0;
  const sum = scores.reduce((acc, score) => acc + score, 0);
  return Math.round(sum / scores.length);
}