import { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import { list } from '../../datasource/api-service';
import ListServiceItem from './ListServiceItem';

function ListService() {
    const [serviceList, setServiceList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState('')

    const LoadService = () => {
        list()
            .then((res) => {
                if (res.success) {
                    setServiceList(res.data || []);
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
        LoadService();
    }, []);

    return (
        //   -- Main Content --
        <main className="container">
            <div className="row">
                <h1>Service List</h1>
                <p className="flash"><span>{errorMsg}</span></p>
                <div>
                    <Link to="/services/add" className="btn btn-primary align-self-end" role="button">
                        <i className="fas fa-plus-circle"></i> Add a new Service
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
                    {!isLoading && serviceList.length === 0 && <div>No services found.</div>}
                    {!isLoading && serviceList.length > 0 &&
                        <table className="table table-bordered table-striped table-hover">
                            <thead>
                                {/* -- Header Row-- */}
                                <tr>
                                    <th className="text-center">Title</th>
                                    <th className="text-center">Description</th>
                                    <th className="text-center" colSpan="2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* -- Repeatable Template Row -- */}
                                {serviceList.map(serviceItem =>
                                    <ListServiceItem
                                        key={serviceItem.id}
                                        service={serviceItem}
                                        onRemove={LoadService} />
                                )}
                            </tbody>
                        </table>}
                </div>
            </div >
        </main >)
}

export default ListService;
