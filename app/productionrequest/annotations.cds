using MatAdmin as service from '../../srv/service';
annotate service.Mproduct with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'plant',
                Value : plant,
            },
            {
                $Type : 'UI.DataField',
                Label : 'matl_no',
                Value : matl_no,
            },
            {
                $Type : 'UI.DataField',
                Label : 'matl_desc',
                Value : matl_desc,
            },
            {
                $Type : 'UI.DataField',
                Label : 'date',
                Value : date,
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : 'matl_no',
            Value : matl_no,
        },
        {
            $Type : 'UI.DataField',
            Label : 'plant',
            Value : plant,
        },
        {
            $Type : 'UI.DataField',
            Label : 'matl_desc',
            Value : matl_desc,
        },
        {
            $Type : 'UI.DataField',
            Label : 'date',
            Value : date,
        },
    ],
);

