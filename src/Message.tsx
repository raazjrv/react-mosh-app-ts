function Message () {
    //the below line is jsx: javascript xml.  the below line of code gets compiled into js
    const name = ''
    if (name)
        return <h1>Hello {name}</h1>
    return <h1>Hello World</h1>;
}

export default Message;