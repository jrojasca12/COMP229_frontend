import { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import { list } from '../../datasource/api-reference';
import ListReferenceItem from './ListReferenceItem';

function ListReference() {
    const [referenceList, setReferenceList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState('')

    const LoadReference = () => {
        list()
            .then((res) => {
                if (res.success) {
                    setReferenceList(res.data || []);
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
        LoadReference();
    }, []);

    return (
        //   -- Main Content --
        <main className="container">
            <div className="row">
                <h1>Reference List</h1>
                <p className="flash"><span>{errorMsg}</span></p>
                <div>
                    <Link to="/references/add" className="btn btn-primary align-self-end" role="button">
                        <i className="fas fa-plus-circle"></i> Add a new Reference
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
                    {!isLoading && referenceList.length === 0 && <div>No references found.</div>}
                    {!isLoading && referenceList.length > 0 &&
                        <table className="table table-bordered table-striped table-hover">
                            <thead>
                                {/* -- Header Row-- */}
                                <tr>
                                    <th className="text-center">Name</th>
                                    <th className="text-center">Testimonial</th>
                                    <th className="text-center">Position</th>
                                    <th className="text-center">Company</th>
                                    <th className="text-center" colSpan="2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* -- Repeatable Template Row -- */}
                                {referenceList.map(referenceItem =>
                                    <ListReferenceItem
                                        key={referenceItem.id}
                                        reference={referenceItem}
                                        onRemove={LoadReference} />
                                )}
                            </tbody>
                        </table>}
                </div>
            </div >
        </main >)
}

export default ListReference;
