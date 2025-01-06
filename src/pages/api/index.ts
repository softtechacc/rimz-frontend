/* 
    All API here is fake.
    Do not use the file for further integration with the backend.
*/

export interface IFakeStore {
    address: string;
    number: string;
    date: string;
    time: string;
}

export const getFakeStores = async (): Promise<IFakeStore[]> => {
    return [
        {
            address: "Al Quoz Industrial Area, United Arab Emirates",
            number: "+1 408 344-8889",
            date: "May 10",
            time: "from 09:00 to 20:00"
        }, {
            address: "Warehouse St - 4 26th Dubai, United Arab Emirates",
            number: "+1 408 344-7441",
            date: "May 10",
            time: "from 09:00 to 20:00"
        }
    ]
}