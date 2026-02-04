import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const SendParcel = () => {
    const { register, handleSubmit, control, formState: { errors } } = useForm();
    
    const serviceCenter = useLoaderData()
    const duplicateRegion = serviceCenter.map(c => c.region)
    const region = [...new Set(duplicateRegion)]
    const senderRegion = useWatch({control, name: 'senderRegion'})
    const recieverRegion = useWatch({control, name: 'recieverRegion'})

    const districtByRegion = (region) => {
        const regionDistricts = serviceCenter.filter(c => c.region === region)
        const districts = regionDistricts.map(d => d.district)
        return districts
    }
    
    const handleSendParcel = (data) => {
        console.log(data);
        const isDocumnet = (data.parcelType === "document")
        const isSameDistrict = (data.senderDistrict === data.recieverDistrict)
        console.log(isSameDistrict)
        const parcelWeight = parseFloat(data.percelWeight)
        let cost = 0

        if(isDocumnet){
            cost = isSameDistrict ? 60 : 80;
        }
        else{
            if(parcelWeight < 3){
                cost = isSameDistrict ? 110 : 150;
            }
            else {
                const minCharge = isSameDistrict ? 110 : 150
                const overWeight = parcelWeight - 3
                const extraCharge = isSameDistrict ? (overWeight*40) : (overWeight*40) + 40
                cost = minCharge + extraCharge
            }
        }

        
        Swal.fire({
            title: "Agree with the cost?",
            text: `You will be charged ${cost}`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "I agree"
            }).then((result) => {
                if (result.isConfirmed) {
                    console.log(cost)
                }
        });
    };

    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center my-10 px-4 py-10">
        <div className="bg-white w-full max-w-5xl rounded-2xl shadow-xl p-6 md:p-10">

            <h2 className="text-3xl md:text-5xl font-bold text-primary text-center mb-8">Send A Parcel</h2>

            <form onSubmit={handleSubmit(handleSendParcel)} className="space-y-8">

            {/* Parcel type */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <label className="label cursor-pointer gap-2">
                <input type="radio" value="document" {...register("parcelType")} className="radio radio-primary" defaultChecked />
                <span>Document</span>
                </label>

                <label className="label cursor-pointer gap-2">
                <input type="radio" value="non-document" {...register("parcelType")} className="radio radio-primary" />
                <span>Non-document</span>
                </label>
            </div>

            {/* Parcel info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <fieldset>
                <label className="label font-semibold">Parcel Name</label>
                <input type="text" {...register("percelName")} className="input input-bordered w-full" placeholder="Parcel Name" />
                </fieldset>

                <fieldset>
                <label className="label font-semibold">Parcel Weight (KG)</label>
                <input type="number" {...register("percelWeight")} className="input input-bordered w-full" placeholder="Weight in KG" />
                </fieldset>
            </div>

            {/* Sender & Receiver */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Sender */}
                <div className="bg-base-100 rounded-xl p-5 shadow-sm">
                <h3 className="text-xl font-bold text-primary mb-4">Sender Details</h3>
                {["senderName", "senderAddress", "senderPhone"].map((field, i) => (
                    <input
                    key={i}
                    type="text"
                    {...register(field)}
                    className="input input-bordered w-full mb-4"
                    placeholder={field.replace("sender", "Sender ")}
                    />
                ))}

                    {/* sender region */}
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Select Region</legend>
                        <select defaultValue="Pick a Region" {...register("senderRegion")} className="select w-full">
                            <option disabled={true}>Select a Region</option>
                            {
                                region.map((r,i) => <option key={i} value={r}>{r}</option>)
                            }
                            
                            
                        </select>
                    </fieldset>
                    
                    {/* sender district */}
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Select District</legend>
                        <select defaultValue="Pick a District" {...register("senderDistrict")} className="select w-full">
                            <option disabled={true}>Select a District</option>
                            {
                                districtByRegion(senderRegion).map((r,i) => <option key={i} value={r}>{r}</option>)
                            }
                            
                            
                        </select>
                    </fieldset>


                </div>

                {/* Receiver */}
                <div className="bg-base-100 rounded-xl p-5 shadow-sm">
                    <h3 className="text-xl font-bold text-primary mb-4">Receiver Details</h3>
                    {["receiverName", "receiverAddress", "receiverPhone"].map((field, i) => (
                        <input
                        key={i}
                        type="text"
                        {...register(field)}
                        className="input input-bordered w-full mb-4"
                        placeholder={field.replace("receiver", "Receiver ")}
                        />
                    ))}

                     {/* reciever region */}
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Select Region</legend>
                        <select defaultValue="Pick a Region" {...register("recieverRegion")} className="select w-full">
                            <option disabled={true}>Select a Region</option>
                            {
                                region.map((r,i) => <option key={i} value={r}>{r}</option>)
                            }
                            
                            
                        </select>
                    </fieldset>
                    
                    {/* reciever district */}
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Select District</legend>
                        <select defaultValue="Pick a District" {...register("recieverDistrict")} className="select w-full">
                            <option disabled={true}>Select a District</option>
                            {
                                districtByRegion(recieverRegion).map((d,i) => <option key={i} value={d}>{d}</option>)
                            }
                            
                            
                        </select>
                    </fieldset>
                </div>

            </div>

            {/* Submit */}
            <div className="text-center">
                <button className="btn btn-primary px-10 text-lg">
                Send Parcel
                </button>
            </div>

            </form>
        </div>
        </div>
    );
    };

    export default SendParcel;
