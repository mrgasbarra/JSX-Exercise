const RandomSelector = (props) => {
    const indx = Math.floor(Math.random() * props.choices.length);
    const choice = props.choices[indx];
    return (
        <div>{choice}</div>
    )
}