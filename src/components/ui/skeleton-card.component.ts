import { Component } from '@angular/core';

@Component({
    selector: 'app-skeleton-card',
    standalone: true,
    template: `
    <div class="h-full bg-white border border-slate-200 rounded-2xl p-6 flex flex-col relative overflow-hidden">
      <!-- Header -->
      <div class="flex justify-between items-start mb-4">
        <div class="flex gap-2 items-center">
            <div class="h-6 w-20 bg-slate-100 rounded-md animate-pulse"></div>
            <div class="h-6 w-16 bg-slate-100 rounded-md animate-pulse"></div>
        </div>
      </div>

      <!-- Content -->
      <div class="h-7 w-3/4 bg-slate-100 rounded mb-3 animate-pulse"></div>
      <div class="h-7 w-1/2 bg-slate-100 rounded mb-6 animate-pulse"></div>
      
      <div class="h-4 w-full bg-slate-100 rounded mb-2 animate-pulse"></div>
      <div class="h-4 w-full bg-slate-100 rounded mb-2 animate-pulse"></div>
      <div class="h-4 w-2/3 bg-slate-100 rounded mb-6 animate-pulse"></div>

      <!-- Tags -->
      <div class="flex flex-wrap gap-2 mb-4">
         <div class="h-5 w-12 bg-slate-100 rounded animate-pulse"></div>
         <div class="h-5 w-16 bg-slate-100 rounded animate-pulse"></div>
         <div class="h-5 w-10 bg-slate-100 rounded animate-pulse"></div>
      </div>

      <!-- Meta Info -->
      <div class="pt-4 border-t border-slate-100 flex items-center gap-3 mt-auto">
         <div class="h-8 w-8 rounded-full bg-slate-100 animate-pulse"></div>
         <div class="space-y-1">
             <div class="h-3 w-24 bg-slate-100 rounded animate-pulse"></div>
             <div class="h-3 w-16 bg-slate-100 rounded animate-pulse"></div>
         </div>
      </div>
    </div>
  `
})
export class SkeletonCardComponent { }
