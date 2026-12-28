/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import { mdxComponents } from './mdx-components';
import { useState, useEffect, useMemo } from 'react';

interface MdxRendererProps {
  code: string;
  components?: typeof mdxComponents;
}

// Custom hook to replace next-contentlayer/hooks as it's incompatible with React 19
function useMDXComponent(code: string) {
  return useMemo(() => {
    if (!code) return null;

    // React 19 shim for Contentlayer's bundled dev runtime
    // Prevent runtime errors when internal React shape differs in production
    const internals = (React as any)?.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    if (internals) {
      // Ensure the shared internals object exposes an `.A.getOwner` function
      // which some compiled MDX/react helpers expect. Provide a no-op fallback.
      try {
        if (!internals.A || typeof internals.A.getOwner !== 'function') {
          // Use Object.defineProperty to avoid issues if A is a non-writable property
          if (!internals.A) {
            // eslint-disable-next-line react-hooks/immutability
            internals.A = {};
          }
          if (typeof internals.A === 'object' && internals.A !== null) {
            Object.defineProperty(internals.A, 'getOwner', {
              value: () => null,
              writable: true,
              configurable: true
            });
          }
        }
      } catch {
        // Ignore any failures when attempting to patch internals
      }

      // Also handle usingClientJSXValidator which is sometimes accessed
      try {
        if (internals.usingClientJSXValidator === undefined) {
          // eslint-disable-next-line react-hooks/immutability
          internals.usingClientJSXValidator = {
            recentlyCreatedOwnerStacks: [],
            getCurrentStack: () => "",
          };
        }
      } catch {
        // Ignore
      }
    }

    const fullScope = {
      React,
      ...jsxRuntime,
      // Provide the module itself under common names used by different compilers
      _jsx_runtime: jsxRuntime,
      jsx_runtime: jsxRuntime,
      _react_jsx_runtime: jsxRuntime,
      _react: React,
      // Support ESBuild-style imports
      import_react: { default: React, ...React },
      import_jsx_runtime: { default: jsxRuntime, ...jsxRuntime },
      // Ensure these are available even if jsxRuntime is empty or missing them
      jsx: (jsxRuntime as any).jsx || (React as any).createElement,
      jsxs: (jsxRuntime as any).jsxs || (React as any).createElement,
      Fragment: (jsxRuntime as any).Fragment || (React as any).Fragment,
      // Provide underscore-prefixed versions which are commonly used by MDX compilers
      _jsx: (jsxRuntime as any).jsx || (React as any).createElement,
      _jsxs: (jsxRuntime as any).jsxs || (React as any).createElement,
      _Fragment: (jsxRuntime as any).Fragment || (React as any).Fragment,
      _jsxDEV: (jsxRuntime as any).jsxDEV || (jsxRuntime as any).jsx || (React as any).createElement,
    };

    // Filter out 'default' as it's a reserved word and cannot be used as a function parameter name
    const keys = Object.keys(fullScope).filter(key => key !== 'default');
    const values = keys.map(key => (fullScope as any)[key]);
    
    try {
       
      const fn = new Function(...keys, code);
      const result = fn(...values);

      if (!result) return null;

      // 1. Check if it's an object with a 'default' property (standard ES module)
      if (typeof result === 'object') {
        if (typeof (result as any).default === 'function') {
          return (result as any).default;
        }
        
        // 2. Fallback for some bundling patterns where the component might be under 'Component'
        if (typeof (result as any).Component === 'function') {
          return (result as any).Component;
        }

        // 3. Fallback: return the first function found in the object (last resort)
        const firstFunction = Object.values(result).find(v => typeof v === 'function');
        if (firstFunction) return firstFunction as any;
      }

      // 4. If the result itself is a component function, return it
      if (typeof result === 'function') return result as any;

      return null;
    } catch (e) {
      console.error('Failed to create MDX component', e);
      return null;
    }
  }, [code]);
}

export function MdxRenderer({ code, components }: MdxRendererProps) {
  const [isMounted, setIsMounted] = useState(false);
  
  const Component = useMDXComponent(code || "");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted || !code) {
    return (
      <div className="animate-pulse bg-gray-100 h-40 w-full rounded-lg" />
    );
  }

  if (!Component) return null;

  return <Component components={components ?? mdxComponents} />;
}
