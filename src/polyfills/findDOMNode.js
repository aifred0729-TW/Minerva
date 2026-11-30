/**
 * Polyfill for ReactDOM.findDOMNode, removed in React 19.
 *
 * react-draggable 4.x calls findDOMNode internally when nodeRef is
 * not supplied. This shim covers the two shapes it actually passes:
 *   1. A raw DOM element - returned as-is.
 *   2. A class-component instance - fiber walk to the first host node.
 */
import * as ReactDOM from 'react-dom';

if (!ReactDOM.findDOMNode) {
  ReactDOM.findDOMNode = function findDOMNode(componentOrElement) {
    if (componentOrElement == null) return null;
    if (componentOrElement.nodeType === 1) return componentOrElement;
    const fiber =
      componentOrElement._reactInternals ||
      componentOrElement._reactInternalInstance;
    if (fiber) {
      let node = fiber;
      while (node) {
        if (node.stateNode && node.stateNode.nodeType === 1) {
          return node.stateNode;
        }
        node = node.child;
      }
    }
    return null;
  };
}
