import { HttpTypes } from "@medusajs/framework/types"
import {
  MedusaRequest,
  MedusaResponse,
  refetchEntities,
} from "@medusajs/framework/http"

export const GET = async (
  req: MedusaRequest<HttpTypes.StoreRegionFilters>,
  res: MedusaResponse<HttpTypes.StoreRegionListResponse>
) => {
  const {
    data: regions,
    metadata,
  } = await refetchEntities({
    entity: "region",
    scope: req.scope,
    idOrFilter: req.filterableFields,
    ...req.queryConfig,
    options: {
      cache: {
        enable: true,
      },
    },
  })

  res.json({
    regions,
    count: metadata.count,
    offset: metadata.skip,
    limit: metadata.take,
  })
}
