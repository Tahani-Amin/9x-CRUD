export default function SkeletonRow() {
  return (
    <tr className="skeleton-row">
      <td><div className="skeleton skeleton-name" /></td>
      <td><div className="skeleton skeleton-email" /></td>
      <td><div className="skeleton skeleton-role" /></td>
      <td><div className="skeleton skeleton-badge" /></td>
      <td><div className="skeleton skeleton-actions" /></td>
    </tr>
  )
}