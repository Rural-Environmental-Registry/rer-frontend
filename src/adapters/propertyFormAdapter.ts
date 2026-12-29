import type { FormData } from '@/context/FormContext.vue'
import { normalizeOptionalText } from '@/utils/optionalField'

function attributeValue(attributes: any[] | undefined, name: string): string {
  return normalizeOptionalText(attributes?.find((a: any) => a.name === name)?.value)
}

export function adaptApiDataToFormData(apiData: any): FormData {
  return {
    mapData: apiData.mapData || {},

    registrarDetails: {
      id: apiData.registrar?.identifier || '',
      dateOfBirth: normalizeOptionalText(apiData.registrar?.dateOfBirth),
      name: apiData.registrar?.name || '',
      mothersName: apiData.registrar?.mothersName || '',
      representative: apiData.representative
        ? {
            id: apiData.representative.identifier || '',
            dateOfBirth: normalizeOptionalText(apiData.representative.dateOfBirth),
            name: apiData.representative.name || '',
            mothersName: apiData.representative.mothersName || '',
          }
        : undefined,
    },

    landHoldersInformation: {
      landHoldersData:
        apiData.owners?.map((o: any) => ({
          id: o.identifier || '',
          dateOfBirth: normalizeOptionalText(o.dateOfBirth),
          name: o.name || '',
          mothersName: o.mothersName || '',
          legalPersonality: attributeValue(o.attributes, 'landholderType'),
        })) || [],
    },

    ruralProperties: {
      propertyName: apiData.propertyName || '',
      state: apiData.stateDistrict || '',
      city: apiData.municipality || '',
      zipCode: apiData.zipcode || '',
      locationZonenv: (String(apiData.locationZone || 'rural').toLowerCase() as 'rural') || 'urban',
      propertyAccessDescription: attributeValue(
        apiData.attributes,
        'property_access_description',
      ),
      mailingAddress: {
        recipientName: attributeValue(apiData.attributes, 'mailing_address_recipient_name'),
        addressStreet: attributeValue(apiData.attributes, 'mailing_address_street'),
        number: attributeValue(apiData.attributes, 'mailing_address_number'),
        additionalInformation: attributeValue(
          apiData.attributes,
          'mailing_address_additional_info',
        ),
        neighborhood: attributeValue(apiData.attributes, 'mailing_address_neighborhood'),
        zipCode: attributeValue(apiData.attributes, 'mailing_address_zip_code'),
        state: attributeValue(apiData.attributes, 'mailing_address_state'),
        city: attributeValue(apiData.attributes, 'mailing_address_city'),
        email: attributeValue(apiData.attributes, 'mailing_address_email'),
        telephone: attributeValue(apiData.attributes, 'mailing_address_telephone'),
      },
    },

    propertyRights: {
      propertyRightsData:
        apiData.documents?.map((doc: any) => {
          return {
            propertyLandholding: attributeValue(doc.attributes, 'holdingType'),
            registeredPropertyName: doc.registeredPropertyName || '',
            area: doc.area || 0,
            documentType: (doc.documentType || '').toLowerCase(),
            titleDeedLandDocument: attributeValue(doc.attributes, 'deed'),
            documentDate: attributeValue(doc.attributes, 'documentDate'),
            book: attributeValue(doc.attributes, 'book'),
            page: attributeValue(doc.attributes, 'page'),
            stateOfTheNotaryOffice: attributeValue(doc.attributes, 'state_of_notary_office'),
            cityOfTheNotaryOffice: attributeValue(doc.attributes, 'city_of_notary_office'),
            propertyCertification: attributeValue(doc.attributes, 'property_certification'),
            nationalRuralPropertyRegistrationNumber: attributeValue(
              doc.attributes,
              'national_rural_land_registration_number',
            ),
          }
        }) || [],
    },
  }
}
