import {
  ArchiveIcon,
  EyeIcon,
  ImageIcon,
  MoreVerticalIcon,
  QrCodeIcon,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ConditionBadge } from './ConditionBadge'
import type { AssetCondition, MedicalAsset } from './inventory.types'

interface InventoryTableRowProps {
  asset: MedicalAsset
  isDuplicateInventory: boolean
  onSelectAsset: (assetId: string) => void
  onOpenQr: (assetId: string) => void
  onChangeCondition: (assetId: string, condition: AssetCondition) => void
  onArchiveAsset: (assetId: string) => void
}

export function InventoryTableRow({
  asset,
  isDuplicateInventory,
  onSelectAsset,
  onOpenQr,
  onChangeCondition,
  onArchiveAsset,
}: InventoryTableRowProps) {
  return (
    <tr className="transition-colors hover:bg-surface-subtle/70">
      <th
        scope="row"
        className="border-b border-border/60 px-3 py-3 text-left align-middle font-normal"
      >
        <button
          type="button"
          onClick={() => onSelectAsset(asset.assetId)}
          className="flex items-center gap-2.5 text-left transition-colors hover:text-brand focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
        >
          {asset.photoUrl ? (
            <img
              src={asset.photoUrl}
              alt=""
              className="size-8 shrink-0 rounded-lg border border-border/60 object-cover"
            />
          ) : (
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-muted-foreground">
              <ImageIcon className="size-3.5" />
            </span>
          )}
          <div className="flex flex-col">
            <span
              title={asset.assetName}
              className="max-w-52 truncate font-medium text-foreground"
            >
              {asset.assetName}
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">
              {asset.assetId}
            </span>
          </div>
        </button>
      </th>
      <td className="border-b border-border/60 px-3 py-3 align-middle text-foreground/85">
        <span
          title={asset.brand || undefined}
          className="block max-w-36 truncate"
        >
          {asset.brand || '—'}
        </span>
      </td>
      <td className="border-b border-border/60 px-3 py-3 align-middle text-foreground/85">
        <span
          title={asset.model || undefined}
          className="block max-w-40 truncate"
        >
          {asset.model || '—'}
        </span>
      </td>
      <td className="border-b border-border/60 px-3 py-3 align-middle font-mono text-xs whitespace-nowrap text-foreground/80">
        {asset.serialNumber || (
          <span className="font-sans text-muted-foreground">—</span>
        )}
      </td>
      <td className="border-b border-border/60 px-3 py-3 align-middle whitespace-nowrap">
        <ConditionBadge condition={asset.condition} />
      </td>
      <td className="border-b border-border/60 px-3 py-3 align-middle whitespace-nowrap">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-xs text-foreground/85">
            {asset.inventoryNumber || '—'}
          </span>
          {isDuplicateInventory && (
            <Badge
              variant="outline"
              className="h-5 rounded-full px-1.5 text-[10px] text-status-warn"
            >
              Duplikat
            </Badge>
          )}
        </div>
      </td>
      <td className="border-b border-border/60 px-3 py-3 align-middle">
        {asset.location ? (
          <span
            title={asset.location}
            className="block max-w-52 truncate text-foreground/85"
          >
            {asset.location}
          </span>
        ) : (
          <span className="text-xs whitespace-nowrap text-status-warn">
            Belum ditentukan
          </span>
        )}
      </td>
      <td className="border-b border-border/60 px-2 py-3 text-right align-middle whitespace-nowrap">
        <div className="inline-flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() => onOpenQr(asset.assetId)}
            aria-label={`Generate QR untuk ${asset.assetName}`}
            className="rounded-lg"
          >
            <QrCodeIcon data-icon="inline-start" />
            QR
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Aksi untuk ${asset.assetName}`}
                />
              }
            >
              <MoreVerticalIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuLabel>{asset.assetName}</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => onSelectAsset(asset.assetId)}>
                  <EyeIcon />
                  Lihat & Edit Detail
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onOpenQr(asset.assetId)}>
                  <QrCodeIcon />
                  Generate QR Code
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuLabel>Ubah Kondisi</DropdownMenuLabel>
                <DropdownMenuItem
                  onClick={() => onChangeCondition(asset.assetId, 'B')}
                >
                  Baik (B)
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onChangeCondition(asset.assetId, 'RR')}
                >
                  Rusak Ringan (RR)
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onChangeCondition(asset.assetId, 'RB')}
                >
                  Rusak Berat (RB)
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => onArchiveAsset(asset.assetId)}
                >
                  <ArchiveIcon />
                  Arsipkan Unit
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  )
}
