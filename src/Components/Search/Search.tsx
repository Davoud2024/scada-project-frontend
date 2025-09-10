import React, { useState, type ChangeEvent, type JSX, type SyntheticEvent } from 'react'

interface Props { }

const Search: React.FC<Props> = (props: Props): JSX.Element => {
    const [search, setSearch] = useState<string>("");
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
        console.log(search);
    }

    const onClick = (e: SyntheticEvent) => {
        console.log(e);
    }
    return (
        <div >
            <input value={search} onChange={(e) => handleChange(e)} placeholder="Search..." />
            <button onClick={(e) => onClick(e)}>Search</button>
        </div>
    )
}

export default Search