'use client';

import { useState } from 'react';
import Link from 'next/link';
import projectsData from '@/data/projects.json';

export default function Projects() {
  const [activeTab, setActiveTab] = useState('software');

  const softwareProjects = projectsData.filter(project => project.type === 'software');
  const experimentProjects = projectsData.filter(project => project.type === 'experiment' || project.type === 'life-project');

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100';
      case 'completed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100';
    }
  };

  const getProjectSlug = (title) => {
    return title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  };

  const ProjectCard = ({ project }) => {
    const projectSlug = getProjectSlug(project.title);
    const projectPath = `/projects/${projectSlug}`;
    
    return (
      <Link href={projectPath} className="block group">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 p-6 border border-gray-200 dark:border-gray-700 group-hover:border-gray-300 dark:group-hover:border-gray-600">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
              {project.status}
            </span>
          </div>
          
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            {project.pitch}
          </p>
          
          {project.stack && (
            <div className="flex flex-wrap gap-2 mb-4">
              {project.stack.map((tech, index) => (
                <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-sm">
                  {tech}
                </span>
              ))}
            </div>
          )}
          
          <div className="flex items-center justify-between">
            <span className="text-primary font-medium text-sm group-hover:underline">
              Read more →
            </span>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              {new Date(project.lastUpdated).toLocaleDateString()}
            </div>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <div className="container mx-auto px-6 py-12 md:px-12 max-w-6xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">My Laboratory</h1>
        <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          I build small and large projects, both as part of my IT Architecture studies and to explore ideas, 
          discipline, and curiosity in practice. This is my laboratory – where code meets life projects.
        </p>
      </div>

      
      {/* Tab Navigation */}
      <div className="flex justify-center mb-8">
        <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('software')}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              activeTab === 'software'
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Software ({softwareProjects.length})
          </button>
          <button
            onClick={() => setActiveTab('experiments')}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              activeTab === 'experiments'
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Experiments ({experimentProjects.length})
          </button>
        </div>
      </div>
      
      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeTab === 'software' 
          ? softwareProjects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))
          : experimentProjects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))
        }
      </div>
      
      {/* Empty State */}
      {((activeTab === 'software' && softwareProjects.length === 0) || 
        (activeTab === 'experiments' && experimentProjects.length === 0)) && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            No {activeTab} projects yet. Check back soon!
          </p>
        </div>
      )}
    </div>
  );
}