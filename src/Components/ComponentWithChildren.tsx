import React from "react";

const MyComponentWithChildren : React.FC<{title:string,children:any}> = ({title, children}) => {
    return (
        <div>
            <h1>{title}</h1>
            {children}
        </div>
    )
}

export default MyComponentWithChildren;
