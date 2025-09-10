import React, { type JSX } from 'react'
import Search from '../../Components/Search/Search'
import CardList from '../../Components/CardList/CardList'

interface Props { }

const HomePage: React.FC<Props> = (props: Props): JSX.Element => {
    return (
        <div>
            <Search />
            <CardList />
        </div>
    )
}

export default HomePage