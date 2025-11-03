const cds = require('@sap/cds');

module.exports = class Service extends cds.ApplicationService {


    async init() {
        const { Mproduct, NewProd } = this.entities;

        this.after('CREATE', Mproduct, async data => {

            // console.log('CREATE request data:', data);


            console.log('New Mproduct created:', data.matl_no);

            const approver = await SELECT.one.from(NewProd).where({ plant: data.plant });

            // console.log('Approver email fetched:', approver.email);

            const workflowContent = {
                "definitionId": "eu10.sap-build-6eil20m1.matmanagement.matmanageprocess",
                "context": {
                    "plant": data.plant,
                    "matl_no": data.matl_no,
                    "matl_desc": data.matl_desc,
                    "date": data.create_date,
                    "approver": approver.email
                }

            };
            // console.log('Workflow content prepared:', workflowContent);
            const SPA_API = await cds.connect.to('bpa_destination');
            const result = await SPA_API.send('POST', '/workflow/rest/v1/workflow-instances',
                JSON.stringify(workflowContent),
                { "Content-Type": "application/json" }
            );

            // console.log('Response from workflow service:', result);

            // console.log('Workflow trigger response status:', result.status);

            if (result.id === undefined) {
                throw new Error('Failed to trigger the process.');
            } else {
                console.log('Workflow triggered with ID:', result.id);
            }
            // console.log('Workflow triggered successfully:', result);
            return result;


        })

        return super.init();

    }
}


