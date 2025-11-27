import React from "react";
import * as jsxRuntime from "react/jsx-runtime";
import * as jsxDevRuntime from "react/jsx-dev-runtime";
import FiberDebugger from "./fibber-debugger";

export const DEBUG_ERROR_KEY = "debugerror";
// 用于存储所有元素的调试信息（以 Fiber 节点为 key）
const fiberDebugMap = new WeakMap<any, () => Error>();
// 用于存储原生 DOM 元素的调试信息（以 DOM 元素为 key，作为快速查找）
const nativeElementDebugMap = new WeakMap<HTMLElement, () => Error>();

export function interceptReactJSX() {
  // 保存原始函数
  const originalCreateElement = React.createElement;
  const originalJsx = (jsxRuntime as any).jsx;
  const originalJsxs = (jsxRuntime as any).jsxs;
  const originalJsxDEV = (jsxDevRuntime as any).jsxDEV;

  const createElementDebugError = () => {
    const error = new Error();
    return () => error;
  };

  // 检查是否为原生 DOM 元素（字符串类型）
  const isNativeDOMElement = (type: any): boolean => {
    return typeof type === 'string';
  };

  // 劫持 React.createElement
  (React as any).createElement = function (...args: [any, any?, ...any[]]) {
    const type = args[0];
    const debugErrorFn = createElementDebugError();
    
    if (!args[1]) {
      args[1] = {};
    }
    
    if (isNativeDOMElement(type)) {
      // 对于原生 DOM 元素，使用 ref 存储到 WeakMap
      const originalRef = args[1].ref;
      args[1].ref = (element: HTMLElement | null) => {
        if (element) {
          nativeElementDebugMap.set(element, debugErrorFn);
          // 同时通过 Fiber 节点存储
          const fiber = FiberDebugger.getFiberFromDOMNode(element);
          if (fiber) {
            fiberDebugMap.set(fiber, debugErrorFn);
          }
        }
        if (typeof originalRef === 'function') {
          originalRef(element);
        } else if (originalRef && typeof originalRef === 'object' && 'current' in originalRef) {
          (originalRef as React.RefObject<any>).current = element;
        }
      };
    } else {
      // 对于 React 组件，不添加到 props，避免传递到 DOM
      // 通过 ref 尝试找到最终的 DOM 元素并存储
      const originalRef = args[1].ref;
      args[1].ref = (instance: any) => {
        if (instance instanceof HTMLElement) {
          // 如果 ref 直接是 DOM 元素
          nativeElementDebugMap.set(instance, debugErrorFn);
          const fiber = FiberDebugger.getFiberFromDOMNode(instance);
          if (fiber) {
            fiberDebugMap.set(fiber, debugErrorFn);
          }
        }
        
        if (typeof originalRef === 'function') {
          originalRef(instance);
        } else if (originalRef && typeof originalRef === 'object' && 'current' in originalRef) {
          (originalRef as React.RefObject<any>).current = instance;
        }
      };
    }
    
    return originalCreateElement(...args);
  };

  // 劫持 jsx
  (jsxRuntime as any).jsx = function (...args: [any, any]) {
    const type = args[0];
    const debugErrorFn = createElementDebugError();
    
    if (!args[1]) {
      args[1] = {};
    }
    
    if (isNativeDOMElement(type)) {
      // 对于原生 DOM 元素，使用 ref 存储到 WeakMap
      const originalRef = args[1].ref;
      args[1].ref = (element: HTMLElement | null) => {
        if (element) {
          nativeElementDebugMap.set(element, debugErrorFn);
          // 同时通过 Fiber 节点存储
          const fiber = FiberDebugger.getFiberFromDOMNode(element);
          if (fiber) {
            fiberDebugMap.set(fiber, debugErrorFn);
          }
        }
        if (typeof originalRef === 'function') {
          originalRef(element);
        } else if (originalRef && typeof originalRef === 'object' && 'current' in originalRef) {
          (originalRef as React.RefObject<any>).current = element;
        }
      };
    } else {
      // 对于 React 组件，不添加到 props，避免传递到 DOM
      // 通过 ref 尝试找到最终的 DOM 元素并存储
      const originalRef = args[1].ref;
      args[1].ref = (instance: any) => {
        if (instance instanceof HTMLElement) {
          // 如果 ref 直接是 DOM 元素
          nativeElementDebugMap.set(instance, debugErrorFn);
          const fiber = FiberDebugger.getFiberFromDOMNode(instance);
          if (fiber) {
            fiberDebugMap.set(fiber, debugErrorFn);
          }
        }
        
        if (typeof originalRef === 'function') {
          originalRef(instance);
        } else if (originalRef && typeof originalRef === 'object' && 'current' in originalRef) {
          (originalRef as React.RefObject<any>).current = instance;
        }
      };
    }
    
    return originalJsx(...args);
  };

  // 劫持 jsxs
  (jsxRuntime as any).jsxs = function (...args: any[]) {
    const type = args[0];
    const debugErrorFn = createElementDebugError();
    
    if (!args[1]) {
      args[1] = {};
    }
    
    if (isNativeDOMElement(type)) {
      // 对于原生 DOM 元素，使用 ref 存储到 WeakMap
      const originalRef = args[1].ref;
      args[1].ref = (element: HTMLElement | null) => {
        if (element) {
          nativeElementDebugMap.set(element, debugErrorFn);
          // 同时通过 Fiber 节点存储
          const fiber = FiberDebugger.getFiberFromDOMNode(element);
          if (fiber) {
            fiberDebugMap.set(fiber, debugErrorFn);
          }
        }
        if (typeof originalRef === 'function') {
          originalRef(element);
        } else if (originalRef && typeof originalRef === 'object' && 'current' in originalRef) {
          (originalRef as React.RefObject<any>).current = element;
        }
      };
    } else {
      // 对于 React 组件，不添加到 props，避免传递到 DOM
      // 通过 ref 尝试找到最终的 DOM 元素并存储
      const originalRef = args[1].ref;
      args[1].ref = (instance: any) => {
        if (instance instanceof HTMLElement) {
          // 如果 ref 直接是 DOM 元素
          nativeElementDebugMap.set(instance, debugErrorFn);
          const fiber = FiberDebugger.getFiberFromDOMNode(instance);
          if (fiber) {
            fiberDebugMap.set(fiber, debugErrorFn);
          }
        }
        
        if (typeof originalRef === 'function') {
          originalRef(instance);
        } else if (originalRef && typeof originalRef === 'object' && 'current' in originalRef) {
          (originalRef as React.RefObject<any>).current = instance;
        }
      };
    }
    
    return originalJsxs(...args);
  };

  // 劫持 jsxDEV
  if (originalJsxDEV) {
    (jsxDevRuntime as any).jsxDEV = function (...args: any[]) {
      const type = args[0];
      const debugErrorFn = createElementDebugError();
      
      if (!args[1]) {
        args[1] = {};
      }
      
      if (isNativeDOMElement(type)) {
        // 对于原生 DOM 元素，使用 ref 存储到 WeakMap
        const originalRef = args[1].ref;
        args[1].ref = (element: HTMLElement | null) => {
          if (element) {
            nativeElementDebugMap.set(element, debugErrorFn);
            const fiber = FiberDebugger.getFiberFromDOMNode(element);
            if (fiber) {
              fiberDebugMap.set(fiber, debugErrorFn);
            }
          }
          if (typeof originalRef === 'function') {
            originalRef(element);
          } else if (originalRef && typeof originalRef === 'object' && 'current' in originalRef) {
            (originalRef as React.RefObject<any>).current = element;
          }
        };
      } else {
        // 对于 React 组件，不添加到 props，避免传递到 DOM
        const originalRef = args[1].ref;
        args[1].ref = (instance: any) => {
          // 延迟查找 DOM 元素，因为组件可能还没有完全渲染
          setTimeout(() => {
            let domElement: HTMLElement | null = null;
            
            if (instance instanceof HTMLElement) {
              domElement = instance;
            } else if (instance && typeof instance === 'object') {
              // 尝试从组件实例找到 DOM 元素
              if (instance instanceof HTMLElement) {
                domElement = instance;
              } else {
                // 通过 Fiber 查找
                const fiber = FiberDebugger.getFiberFromDOMNode(instance as any);
                if (fiber?.stateNode instanceof HTMLElement) {
                  domElement = fiber.stateNode;
                }
              }
            }
            
            if (domElement) {
              nativeElementDebugMap.set(domElement, debugErrorFn);
              const fiber = FiberDebugger.getFiberFromDOMNode(domElement);
              if (fiber) {
                fiberDebugMap.set(fiber, debugErrorFn);
              }
            }
          }, 0);
          
          if (typeof originalRef === 'function') {
            originalRef(instance);
          } else if (originalRef && typeof originalRef === 'object' && 'current' in originalRef) {
            (originalRef as React.RefObject<any>).current = instance;
          }
        };
      }
      
      return originalJsxDEV(...args);
    };
  }
}

export function getDebugErrorFromSelector(selector: string) {
  const element = document.querySelector(selector);
  if (!element) {
    return null;
  }
  
  // 首先尝试从 WeakMap 获取（原生 DOM 元素）
  const nativeDebugErrorFn = nativeElementDebugMap.get(element as HTMLElement);
  if (nativeDebugErrorFn) {
    return {
      element,
      debugError: nativeDebugErrorFn(),
    };
  }
  
  // 然后尝试通过 Fiber 节点获取
  const fiber = FiberDebugger.getFiberFromDOMNode(element as HTMLElement);
  if (fiber) {
    const fiberDebugErrorFn = fiberDebugMap.get(fiber);
    if (fiberDebugErrorFn) {
      return {
        element,
        debugError: fiberDebugErrorFn(),
      };
    }
  }
  
  return null;
}