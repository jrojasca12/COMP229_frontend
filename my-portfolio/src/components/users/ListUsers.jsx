import { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import { list } from '../../datasource/api-user';
import ListUserItem from './ListUserItem';

function ListUser() {
    const [userList, setUserList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState('')

    const LoadUser = () => {
        list()
            .then((res) => {
                if (res.success) {
                    setUserList(res.data || []);
                }
                else {
                    setErrorMsg(res.message);
                }
            })
            .catch((err) => {
                setErrorMsg(err.message);
                console.log(err);
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    useEffect(() => {
        LoadUser();
    }, []);

    return (
        <main className="container">
            <div className="row">
                <h1>User List</h1>
                <p className="flash"><span>{errorMsg}</span></p>
                <div>
                    <Link to="/users/add" className="btn btn-primary align-self-end" role="button">
                        <i className="fas fa-plus-circle"></i> Add a new User
                    </Link>
                    &nbsp;
                    <Link to="/admin" className="btn btn-secondary align-self-end" role="button">
                        <i className="fas fa-gauge"></i> Dashboard
                    </Link>
                </div>
                <br />
                <br />
                <div className="table-responsive" >
                    {isLoading && <div>Loading...</div>}
                    {!isLoading && userList.length === 0 && <div>No users found.</div>}
                    {!isLoading && userList.length > 0 &&
                        <table className="table table-bordered table-striped table-hover">
                            <thead>
                                {/* -- Header Row-- */}
                                <tr>
                                    <th className="text-center">First Name</th>
                                    <th className="text-center">Last Name</th>
                                    <th className="text-center">Email</th>
                                    <th className="text-center">Admin</th>
                                    <th className="text-center">Created</th>
                                    <th className="text-center" colSpan="2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* -- Repeatable Template Row -- */}
                                {userList.map(userItem =>
                                    <ListUserItem
                                        key={userItem.id}
                                        user={userItem}
                                        onRemove={LoadUser} />
                                )}
                            </tbody>
                        </table>}
                </div>
            </div >
        </main >)
}

export default ListUser;
