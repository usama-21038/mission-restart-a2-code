## Question-1: What is JSX, and why is it used?
Answer:JSX full meaning is JavaScript XML. It is a extension. It is mainly used in React.
It used to create component in React which makes React code cleaner, readable, and easier to build UI.

## Question-2:What is the difference between State and Props?
Answer: Props: Pass data
State: Manage dynamic data

## Question-3: What is the useState hook, and how does it work?
Answer: useState is a react hook that allows functional component to store and manage state.

Basic syntax of useState:
const [state, setState] = useState(initialValue);
Here, 
State is a variable which is store states
setState is a function to update States
and in right side useState is a function that declear initial value.

when call setState function and push here any value then state value is changed.

## Question-4: How can you share state between components in React?
Answer: Share state using Lift State Up method where Parent owns the state and ChildA reads the state, 
and using context api where wrap components with a provider and access it using useContext.

## Qusetion-5: How is event handling done in React?
Answer: Event :
onClick, onChange, onSubmit, onMouseEnter etc . 
Using Handle function.