    // const parent = React.createElement("div",
    //     {id : "parent"},
    //     React.createElement("div",{id:"child"},
    //        [React.createElement("h1",{id:"heading"},"hello react 1"),React.createElement("h2",{},"hello h2")]
    //     )
    // );
    // console.log(parent);
    // const root = ReactDOM.createRoot(document.getElementById("root"));
    // root.render(parent);



    const parent = React.createElement("div",{id:"parent"},
        [React.createElement("div",{id:"child1"},
            [React.createElement("h1",{id:"heading1"},"i'min 1st h1"),
        React.createElement("h2",{id:"heading2"},"i'min 1st h2")]),
        React.createElement("div",{id:"child2"},
            [React.createElement("h1",{id:"heading21"},"i'm in div 2 h1"),
                React.createElement("h2",{id:"heading22"},"i'm in div 2 h2")]
        )]);
        console.log(parent);
        const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(parent);
