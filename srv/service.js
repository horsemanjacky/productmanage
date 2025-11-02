const cds = require('@sap/cds');




class ProductService extends cds.ApplicationService {


    async init() {
        const { Mproduct, NewProd } = this.entities;

        this.after('CREATE', Mproduct, async (data) => {


            console.log('New Mproduct created:', data.matl_no);

            const approver = await SELECT.one.from(NewProd).where({ plant: data.plant });
            console.log('Approver email fetched:', approver.email);

            const workflowContent = {
                "definitionId": "eu10.sap-build-6eil20m1.matmanagement.matmanageprocess",
                "context": {
                    "plant": data.plant,
                    "matl_no": data.matl_no,
                    "matl_desc": data.matl_desc,
                    "date": data.create_date,
                    "scustomer": data.scustomer,
                    "scust_product": data.scust_product,
                    "smat_type": data.smat_type,
                    "sprt_type": data.sprt_type,
                    "die_gross": data.die_gross,
                    "version": data.version,
                    "active": data.active,
                    "sprt_spec": data.sprt_spec,
                    "creator": data.creator,
                    "create_date": data.create_date,
                    "approver": approver.email
                }

            };
            const SPA_API = await cds.connect.to('bpa_destination');
            const result = await SPA_API.send('POST', '/workflow/rest/v1/workflow-instances',
                JSON.stringify(workflowContent),
                { "Content-Type": "application/json" }
            );
            if (result.status !== 201) {
                throw new Error('Failed to trigger the process.');
            }
            return result;


        })

    }
}


module.exports = { ProductService };


// cds.service.imp(async function () {
//     const { Mproduct, NewProd } = this.entities;

//     this.after('CREATE', Mproduct, async (data) => {

//         console.log('New Mproduct created:', data.matl_no);

//         const approver = await SELECT.one.from(NewProd).where({ plant: data.plant });
//         console.log('Approver email fetched:', approver.email);

//         const workflowContent = {
//             "definitionId": "eu10.sap-build-6eil20m1.matmanagement.matmanageprocess",
//             "context": {
//                 "plant": data.plant,
//                 "matl_no": data.matl_no,
//                 "matl_desc": data.matl_desc,
//                 "date": data.create_date,
//                 "scustomer": data.scustomer,
//                 "scust_product": data.scust_product,
//                 "smat_type": data.smat_type,
//                 "sprt_type": data.sprt_type,
//                 "die_gross": data.die_gross,
//                 "version": data.version,
//                 "active": data.active,
//                 "sprt_spec": data.sprt_spec,
//                 "creator": data.creator,
//                 "create_date": data.create_date,
//                 "approver": approver.email
//             }

//         };
//         const SPA_API = await cds.connect.to('bpa_destination');
//         const result = await SPA_API.send('POST', '/workflow/rest/v1/workflow-instances',
//             JSON.stringify(workflowContent),
//             { "Content-Type": "application/json" }
//         );
//         if (result.status !== 201) {
//             throw new Error('Failed to trigger the process.');
//         }
//         return result;

//     })

// })