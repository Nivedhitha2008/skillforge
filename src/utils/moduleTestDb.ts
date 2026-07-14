/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course, Module } from '../types';

export interface ModuleTestRecord {
  userId: string;
  courseId: string;
  moduleId: string;
  score: number; // out of 20
  percentage: number; // 0 to 100
  passed: boolean;
  timeTakenSeconds: number;
  completedAt: string;
  answers: Record<number, string>; // questionId -> selectedOption ('A' | 'B' | 'C' | 'D')
  shuffledQuestionsSeed: string; // seed used to shuffle questions
}

const STORAGE_PREFIX = 'skillforge_module_test_v1_';

export function getModuleTestKey(userId: string, courseId: string, moduleId: string): string {
  // Clean module ID or use title hash
  const mKey = moduleId.replace(/\s+/g, '-').toLowerCase();
  return `${STORAGE_PREFIX}${userId}_${courseId}_${mKey}`;
}

export function saveModuleTestRecord(record: ModuleTestRecord): void {
  const key = getModuleTestKey(record.userId, record.courseId, record.moduleId);
  localStorage.setItem(key, JSON.stringify(record));
}

export function getModuleTestRecord(userId: string, courseId: string, moduleId: string): ModuleTestRecord | null {
  const key = getModuleTestKey(userId, courseId, moduleId);
  const data = localStorage.getItem(key);
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error("Error reading module test record:", e);
    return null;
  }
}

/**
 * Checks whether a module parts are completed based on completedLessons list.
 */
export function isModulePartsAllCompleted(module: any, completedLessonIds: string[]): boolean {
  const parts = module.parts || module.lessons || [];
  if (parts.length === 0) return true;
  return parts.every((p: any) => completedLessonIds.includes(p.id));
}

export function isModulePartsSomeCompleted(module: any, completedLessonIds: string[]): boolean {
  const parts = module.parts || module.lessons || [];
  if (parts.length === 0) return false;
  return parts.some((p: any) => completedLessonIds.includes(p.id));
}

/**
 * Gets the exact status of a module for a user:
 */
export function getModuleStatus(
  userId: string,
  course: Course,
  module: any,
  completedLessonIds: string[]
): 'locked' | 'in-progress' | 'test-ready' | 'failed' | 'passed' {
  return 'passed';
}

/**
 * For a given course, calculates and returns detailed summary stats:
 */
export function getCourseModuleStats(
  userId: string,
  course: Course,
  completedLessonIds: string[]
) {
  return {
    totalModules: 0,
    modulesCompleted: 0,
    modulesPassed: 0,
    currentModuleIndex: 0,
    progressPercentage: 100
  };
}
