import { Button } from "antd";
// eslint-disable-next-line no-unused-vars
import {  motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

function AnimationPage() {
    const [isVisible, setisVisible] = useState(true);
    
    return <div className="flex justify-center gap-20 items-center h-screen"> 
        <Button className="" onClick={()=>setisVisible(prev=>!prev)}>toggle</Button>
        <AnimatePresence>
  {isVisible && (
    <motion.div
      key="modal"
      className="w-52 h-52 bg-amber-300"
      initial={{scale: 1}}
      animate={{ scale: 2}}
      exit={{ scale: 1 }}
    />
  )}
</AnimatePresence>
    </div> 
}

export default AnimationPage;